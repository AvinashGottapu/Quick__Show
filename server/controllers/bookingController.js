import Show from "../models/Show.js";
import Booking from '../models/Booking.js';
import stripe from 'stripe'
import { inngest } from "../inngest/index.js";

// Function to check availability of selected seats for a movie...
const checkSeatsAvailability = async (showId, selectedSeats) => {
    try {
        const showData = await Show.findById(showId);

        if (!showData) return false;

        const occupiedSeats = showData.occupiedSeats;

        const isAnySeatTaken = selectedSeats.some(seat => occupiedSeats[seat]);

        return !isAnySeatTaken;

    } catch (error) {
        console.log(error);
        return false;
    }

}

export const createBooking = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { showId, selectedSeats } = req.body;
        const { origin } = req.headers;

        // CHECK IF THE SEAT IS AVAILABLE FOR THE SELECTED SHOW.. 
        const isAvailable = await checkSeatsAvailability(showId, selectedSeats);

        if (!isAvailable) {
            return res.json({ success: false, message: "Selected Seats are not available." })
        }

        // GET THE SHOW DETAILS..
        const showData = await Show.findById(showId).populate('movie');

        // CREATE A NEW BOOKING..
        const booking = await Booking.create({
            user: userId,
            show: showId,
            amount: showData.showPrice * selectedSeats.length,
            bookedSeats: selectedSeats
        })

        selectedSeats.forEach((seat) => {
            showData.occupiedSeats[seat] = userId;
        })

        showData.markModified('occupiedSeats')
        await showData.save();

        // Stripe Gateway Initialize 
        const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY)

        // CREATING LINE ITEMS FOR STRIPE
        const line_items = [{
            price_data: {
                currency: 'usd',
                product_data: { name: showData.movie.title },
                unit_amount: Math.floor(booking.amount) * 100,
            },
            quantity: 1
        }]

        const session = await stripeInstance.checkout.sessions.create({
            success_url: `${origin}/loading/my-bookings`,
            cancel_url: `${origin}/my-bookings`,
            line_items: line_items,
            mode: 'payment',
            metadata: {
                bookingId: booking._id.toString()
            },
            payment_intent_data: {
                metadata: {
                    bookingId: booking._id.toString()
                }
            },
            expires_at: Math.floor(Date.now() / 1000) + 30 * 60,  // EXPIRES IN 30MIN.. => IT TAKES AS SECONDS
        })

        booking.paymentLink = session.url
        await booking.save();

        // RUN THE INNGEST FUN AFTER 10 MIN..
        await inngest.send({
            name: "app/checkpayment",
            data: {
                bookingId: booking._id.toString()
            }
        })

        res.json({ success: true, url: session.url })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export const getOccupiedSeats = async (req, res) => {
    try {

        const { showId } = req.params;
        const showData = await Show.findById(showId)

        const occupiedSeats = Object.keys(showData.occupiedSeats)

        res.json({ success: true, occupiedSeats });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export const cancelBooking = async (req, res) => {
    try {
        const { bookingId } = req.body;
        const { userId } = req.auth();

        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return res.json({ success: false, message: "Booking not found" })
        }

        if (booking.user !== userId) {
            return res.json({ success: false, message: "Unauthorized" })
        }

        // Check if booking is within 10 minutes
        if (Date.now() - new Date(booking.createdAt).getTime() > 10 * 60 * 1000) {
            return res.json({ success: false, message: "Cancellation period has expired" });
        }

        const showData = await Show.findById(booking.show);

        // Remove occupied seats
        booking.bookedSeats.forEach((seat) => {
            if (showData.occupiedSeats[seat] === userId) {
                delete showData.occupiedSeats[seat];
            }
        });

        showData.markModified('occupiedSeats');
        await showData.save();

        await Booking.findByIdAndDelete(bookingId);

        res.json({ success: true, message: "Booking cancelled successfully" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}
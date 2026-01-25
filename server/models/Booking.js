import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({ 
     user : { type : String, requried : true, ref : 'User' },
     show : { type : String, requried : true, ref : 'Show' },
     amount : { type : Number, requried : true }, 
     bookedSeats : { type : Array, requried : true },
     isPaid : { type : Boolean, default : false },
     paymentLink : { type : String }
}, {  timestamps: true } 
)

const Booking = mongoose.model("Booking",bookingSchema);

export default Booking;
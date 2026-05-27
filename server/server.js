import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express'
import connectDB from './configs/db.js';
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js"
import bookingRouter from './routes/bookingRoutes.js';
import  ShowRourter from './routes/showRoutes.js' 
import adminRouter from './routes/adminRoutes.js';
import userRouter from './routes/userRoutes.js';
import theaterRouter from './routes/theaterRoutes.js';
import { stripeWebhooks } from './controllers/stripeWebhooks.js';


const app = express(); 
const port = 3000; 

await connectDB();


// STRIPE WEBHOOKS ROUTE..
app.use('/api/stripe',express.raw({type : 'application/json'}),stripeWebhooks) 
//Stripe needs the RAW request body to verify the webhook signature (NOT THE JSON)


//MIDDLEWARE...
app.use(express.json()); 
app.use(cors());
app.use('/api/theater',theaterRouter)
app.use(clerkMiddleware())

//API ROUTES
app.get('/',(req,res) => res.send('Server is Live!'));
app.use("/api/inngest", serve({ client: inngest, functions }));
app.use('/api/show',ShowRourter)
app.use('/api/booking',bookingRouter)
app.use('/api/admin',adminRouter)
app.use('/api/user',userRouter)





app.listen(port,() => console.log(`Server listening at http://localhost:${port}`)); 
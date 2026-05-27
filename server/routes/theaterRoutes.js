import express from 'express'
import { theatersNearby } from '../controllers/theaterController.js';

const theaterRouter = express.Router();

theaterRouter.get('/nearby',theatersNearby)


export default theaterRouter;
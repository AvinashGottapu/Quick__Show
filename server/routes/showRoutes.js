import express from 'express'
import { getNowPlayingMovies, addShow, getShows, getShow, getUpcomingMovies, getMovieFromTMDB, getMovieTrailerFromTMDB, getGenres } from '../controllers/showController.js';
import { protectAdmin } from '../middleware/auth.js';

const showRouter = express.Router();

showRouter.get('/now-playing', protectAdmin, getNowPlayingMovies)
showRouter.get('/upcoming', getUpcomingMovies)
showRouter.get('/tmdb/:id', getMovieFromTMDB)
showRouter.get('/tmdb/video/:id', getMovieTrailerFromTMDB)
showRouter.post('/add', protectAdmin, addShow)
showRouter.get('/all', getShows)
showRouter.get('/:movieId', getShow)
showRouter.get('/movies/genres', getGenres);


export default showRouter;
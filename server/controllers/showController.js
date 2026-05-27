import axios from "axios"
import Movie from '../models/Movie.js'
import Show from "../models/Show.js";
import { inngest } from "../inngest/index.js";


// API TO GET NOW PLAYING MOVIES FROM TMDB API
export const getNowPlayingMovies = async (req, res) => {
   try {

      const { data } = await axios.get('https://api.themoviedb.org/3/movie/now_playing', {
         params: { region: 'US', language: 'en-US', page: 1 },
         headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      });

      const movies = data.results;

      res.json({ success: true, movies: movies });

   } catch (error) {
      console.log(error);
      res.json({ success: false, message: error.message })
   }
}

export const getNowPlayingByCity = async (req, res) => {
  try {
    const { city } = req.params;

    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/now_playing",
      {
        params: {
          region: "IN",
          language: "en-IN",
          page: 1,
        },
        headers: {
          Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          accept: "application/json",
        },
      }
    );

    const movies = response.data.results.slice(0, 4).map((m) => ({
      id: m.id,
      title: m.title,
      poster: m.poster_path
        ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
        : null,
      rating: m.vote_average ? Number(m.vote_average.toFixed(1)) : 0,
      release_date: m.release_date,
      overview: m.overview,
      bookUrl: `https://in.bookmyshow.com/explore/movies-${city.toLowerCase()}`,
    }));

    return res.json(movies);
  } catch (err) {
    console.error("TMDB ERROR:", err.response?.data || err.message);

    return res.status(500).json({
      error: "Failed to fetch movies",
      details: err.response?.data || err.message,
    });
  }
};

// API TO GET UPCOMING MOVIES FROM TMDB API
// API TO GET UPCOMING MOVIES FROM TMDB API (Modified to use Discover for better filtering)
export const getUpcomingMovies = async (req, res) => {
   try {
      const { genre, language } = req.query;

      const params = {
         page: 1,
         sort_by: 'primary_release_date.asc',
         'primary_release_date.gte': new Date().toISOString().split('T')[0], // >= Today
         include_adult: false,
         include_video: false,
         with_origin_country: 'US|IN',
         with_release_type: '2|3',   // Movies released in theaters (limited OR wide release)
      };

      if (genre) {
         params.with_genres = genre;
      }
      if (language) {
         params.with_original_language = language
      }

      const { data } = await axios.get(
         `https://api.themoviedb.org/3/discover/movie`,
         {
            params,
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
         }
      );

      const movies = data.results;
      res.json({ success: true, movies: movies });

   } catch (error) {
      console.log(error);
      res.json({ success: false, message: error.message })
   }
}

// API TO GET GENRES LIST
export const getGenres = async (req, res) => {
   try {
      const { data } = await axios.get(
         `https://api.themoviedb.org/3/genre/movie/list`,
         {
            params: { language: 'en-US' },
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
         }
      );
      res.json({ success: true, genres: data.genres });
   } catch (error) {
      console.log("Error fetching genres:", error);
      res.json({ success: false, message: "Failed to fetch genres" });
   }
}

// API TO GET MOVIE DETAILS FROM TMDB (For Coming Soon)
export const getMovieFromTMDB = async (req, res) => {
   try {
      const { id } = req.params;

      const [movieDetailsResponse, movieCreditsResponse] = await Promise.all([
         axios.get(`https://api.themoviedb.org/3/movie/${id}`, {
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` }
         }),
         axios.get(`https://api.themoviedb.org/3/movie/${id}/credits`, {
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` }
         })
      ]);

      const movie = movieDetailsResponse.data;
      const cast = movieCreditsResponse.data.cast;

      // Structure similar to our local DB response for consistency where possible, 
      // but keeping it distinct as purely TMDB data
      res.json({
         success: true,
         movie: {
            ...movie,
            casts: cast // unify naming convention with internal model
         }
      });

   } catch (error) {
      console.log("Error fetching from TMDB:", error);
      res.json({ success: false, message: "Failed to fetch movie details" });
   }
}

export const getMovieTrailerFromTMDB = async (req, res) => {
   try {
      const { id } = req.params;

      const response = await axios.get(
         `https://api.themoviedb.org/3/movie/${id}/videos`,
         {
            headers: {
               Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
            },
         }
      );

      const videos = response.data.results.filter(
         (v) => v.site === "YouTube"
      );

      // Priority order
      const trailer =
         videos.find((v) => v.type === "Trailer") ||
         videos.find((v) => v.type === "Teaser") ||
         videos.find((v) => v.type === "Clip");

      if (!trailer) {
         return res.json({
            success: false,
            message: "No trailer / teaser / clip found",
         });
      }

      res.json({
         success: true,
         video: {
            ...trailer,
            embedUrl: `https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&controls=1`,
         },
      });
   } catch (error) {
      console.log("TMDB video error:", error);
      res.json({ success: false, message: "Failed to fetch video" });
   }
};



// API TO ADD A NEW SHOW TO THE DATABASE
export const addShow = async (req, res) => {
   try {

      const { movieId, showsInput, showPrice } = req.body;
      let movie = await Movie.findById(movieId);

      if (!movie) {
         const [movieDetailsResponse, movieCreditsResponse] = await Promise.all([
            axios.get(`https://api.themoviedb.org/3/movie/${movieId}`, {
               headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` }
            }),

            axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits`, {
               headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` }
            })
         ]);

         const movieApiData = movieDetailsResponse.data;
         const movieCreditsData = movieCreditsResponse.data;

         const movieDetails = {
            _id: movieId,
            title: movieApiData.title,
            overview: movieApiData.overview,
            poster_path: movieApiData.poster_path,
            backdrop_path: movieApiData.backdrop_path,
            genres: movieApiData.genres,
            casts: movieCreditsData.cast,
            release_date: movieApiData.release_date,
            original_language: movieApiData.original_language,
            tagline: movieApiData.tagline || "",
            vote_average: movieApiData.vote_average,
            runtime: movieApiData.runtime
         }

         // ADD MOVIE TO THE DATABASE...
         movie = await Movie.create(movieDetails)

      }

      const showsToCreate = [];

      showsInput.forEach(show => {
         const showDate = show.date;
         show.time.forEach((time) => {
            const dateTimeString = `${showDate}T${time}`;
            showsToCreate.push({
               movie: movieId,
               showDateTime: new Date(dateTimeString),
               showPrice,
               occupiedSeats: {}
            })

         });
      });

      if (showsToCreate.length > 0) {
         await Show.insertMany(showsToCreate);
      }

      // TRIGGER INNGEST EVENT..
      await inngest.send({
         name: "app/show.added",
         data: { movieTitle: movie.title }
      })

      res.json({ success: true, message: "Show Added successfully." })

   } catch (error) {
      console.log(error);
      res.json({ success: false, message: error.message })
   }
}

// API TO GET ALL SHOWS FROM THE DATABASE

export const getShows = async (req, res) => {
   try {

      const shows = await Show.find({ showDateTime: { $gte: new Date() } }).populate('movie').sort({ showDateTime: 1 });

      // filter uniqueShows

      const uniqueShows = new Set(shows.map(show => show.movie))

      res.json({ success: true, shows: Array.from(uniqueShows) })

   } catch (error) {
      console.log(error);
      res.json({ success: false, message: error.message })
   }
}

//API TO GET A SINGLE SHOW FROM THE DATABASE..
export const getShow = async (req, res) => {
   try {
      const { movieId } = req.params;
      // GET ALL UPCOMING SHOWS FOR THE MOVIE..
      const shows = await Show.find({ movie: movieId, showDateTime: { $gte: new Date() } })

      const movie = await Movie.findById(movieId);
      const dateTime = {};

      shows.forEach((show) => {
         const date = show.showDateTime.toISOString().split("T")[0];
         if (!dateTime[date]) {
            dateTime[date] = [];
         }
         dateTime[date].push({ time: show.showDateTime, showId: show._id })
      })
      res.json({ success: true, movie, dateTime });

   } catch (error) {
      console.log(error);
      res.json({ success: false, message: error.message })
   }
}


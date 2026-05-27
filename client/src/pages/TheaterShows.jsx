import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";

const TheaterShows = () => {
  const { city } = useParams();
  const { state } = useLocation();

  const theater = state?.theater;

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const apiBaseUrl =
          import.meta.env.VITE_API_URL || "http://localhost:3000";

        const { data } = await axios.get(
          `${apiBaseUrl}/api/show/now-playing/${city}`
        );

        console.log(data);

        setMovies(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch movies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [city]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading movies...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 px-6 md:px-16">
      <h1 className="text-3xl font-bold mb-2">
        {theater?.cinema_name || "Theater Shows"}
      </h1>

      <p className="text-gray-400 mb-8">
        Now playing in {city}
      </p>

      {movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-white/10 rounded-xl overflow-hidden border border-white/10 hover:scale-105 transition-all duration-300"
            >
              <img
                src={
                  movie.poster ||
                  "https://via.placeholder.com/500x750?text=No+Poster"
                }
                alt={movie.title}
                className="w-full h-72 object-cover"
              />

              <div className="p-4">
                <h2 className="font-semibold text-lg line-clamp-1">
                  {movie.title}
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                  ⭐ {movie.rating}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {movie.release_date}
                </p>

                <button
                  onClick={() =>
                    window.open(movie.bookUrl, "_blank")
                  }
                  className="mt-4 w-full bg-red-500 hover:bg-red-600 transition-all py-2 rounded-lg text-sm font-medium"
                >
                  Book Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TheaterShows;
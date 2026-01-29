import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BlurCircle from "../components/BlurCircle";
import { StarIcon, Calendar, ArrowLeft } from "lucide-react";
import Loading from "../components/Loading";
import { useAppContext } from "../context/AppContext";

const ReleaseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { axios, image_base_url } = useAppContext();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch movie details
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const { data } = await axios.get(`/api/show/tmdb/${id}`);
        if (data.success) {
          setMovie(data.movie);
        }
      } catch (error) {
        console.error("Failed to fetch movie", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id, axios]);

  // Fetch trailer
  useEffect(() => {
    const fetchTrailer = async () => {
      try {
        const { data } = await axios.get(`/api/show/tmdb/video/${id}`);
        if (data.success) {
          setTrailer(data.video);
        }
      } catch {
        console.log("No trailer available");
      }
    };

    fetchTrailer();
  }, [id, axios]);

  if (loading) return <Loading />;
  if (!movie)
    return <div className="text-white text-center pt-40">Movie not found</div>;

  return (
    <div className="px-6 md:px-16 lg:px-40 pt-30 md:pt-50 text-white">
      <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        {/* Poster */}
        <img
          src={
            movie.poster_path
              ? image_base_url + movie.poster_path
              : "https://via.placeholder.com/300x450"
          }
          alt={movie.title}
          className="max-md:mx-auto rounded-xl max-w-70 h-104 object-cover shadow-2xl"
        />

        {/* Details */}
        <div className="relative flex flex-col gap-3">
          <BlurCircle top="-100px" left="-100px" />

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <p className="text-primary font-bold tracking-wider">COMING SOON</p>
          </div>

          <h1 className="text-4xl font-semibold max-w-96">
            {movie.title}
          </h1>

          {movie.vote_average > 0 && (
            <div className="flex items-center gap-2 text-gray-300">
              <StarIcon className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              {movie.vote_average.toFixed(1)} TMDB Rating
            </div>
          )}

          <p className="text-gray-400 mt-2 text-sm max-w-xl">
            {movie.overview}
          </p>

          <p className="flex items-center gap-2 mt-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Release Date: {movie.release_date}</span>
          </p>

          <p className="text-sm text-gray-400">
            {movie.genres?.map((g) => g.name).join(", ")}
          </p>

          {/* Buttons */}
          <div className="flex items-center flex-wrap gap-4 mt-8">
            { trailer && (
              <button
                onClick={() => setShowTrailer(true)}
                className="px-6 py-3 bg-primary/20 border border-primary/50 text-primary rounded-lg font-medium hover:bg-primary/30 transition"
              >
                ▶ Watch Trailer
              </button>
            )}

            <div className="px-6 py-3 bg-red-600/20 border border-red-600/50 text-red-500 rounded-lg font-medium">
              Releasing Soon in Theaters
            </div>
          </div>
        </div>
      </div>

      {/* Cast */}
      {movie.casts?.length > 0 && (
        <>
          <p className="text-lg font-medium mt-20">Cast</p>
          <div className="overflow-x-auto no-scrollbar mt-8 pb-4">
            <div className="flex gap-4 w-max px-4">
              {movie.casts.slice(0, 15).map((cast, index) => (
                <div key={index} className="w-24 text-center">
                  {cast.profile_path ? (
  <img
    src={image_base_url + cast.profile_path}
    className="rounded-full w-20 h-20 object-cover border border-gray-700"
    alt={cast.name}
  />
) : (
  <div className="rounded-full w-20 h-20 bg-black border border-gray-700" />
)}
                  <p className="text-xs mt-3 font-medium line-clamp-2">
                    {cast.name}
                  </p>
                  <p className="text-[10px] text-gray-500 line-clamp-1">
                    {cast.character}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Trailer Modal */}
      {showTrailer && trailer && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
          <div className="relative w-[90%] md:w-[70%] lg:w-[60%] aspect-video bg-black rounded-xl overflow-hidden">
            <button
              onClick={() =>  setShowTrailer(false)}
              className="absolute top-3 left-3 z-10 p-2 bg-black/60 rounded-full hover:bg-black"
            >
              <ArrowLeft className="w-5 h-5 text-white " />
            </button>

            <iframe
              src={trailer.embedUrl}
              className="w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ReleaseDetails;

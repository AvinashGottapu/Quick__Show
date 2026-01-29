import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import {  Tags, Filter, Globe } from 'lucide-react';
import Loading from '../components/Loading';
import { useNavigate } from 'react-router-dom';

const Releases = () => {
  const { axios, image_base_url,language, setLanguage,selectedGenre, setSelectedGenre } = useAppContext();
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [genres, setGenres] = useState([]);

  const [showGenreFilter, setShowGenreFilter] = useState(false);
  const [showLanguageFilter, setShowLanguageFilter] = useState(false);

  const languages = [
    { code: '', label: 'All Languages' },
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'Hindi' },
    { code: 'te', label: 'Telugu' },
  ];

  // 🔹 Fetch genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const { data } = await axios.get('/api/show/movies/genres');
        if (data.success) setGenres(data.genres);
      } catch (error) {
        console.error('Failed to fetch genres', error);
      }
    };
    fetchGenres();
  }, [axios]);

  // 🔹 Fetch movies
  useEffect(() => {
    const fetchUpcomingMovies = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedGenre) params.append('genre', selectedGenre);
        if (language) params.append('language', language);

        const { data } = await axios.get(
          `/api/show/upcoming?${params.toString()}`
        );

        if (data.success) setMovies(data.movies);
      } catch (error) {
        console.error('Failed to fetch movies', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUpcomingMovies();
  }, [axios, selectedGenre, language]);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen pt-24 px-6 md:px-16 lg:px-36 text-white">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 relative">

        {/* FILTER BUTTONS */}
        <div className="absolute left-0 top-0 flex gap-3">

          {/* GENRE FILTER */}
          <button
            onClick={() => {
              setShowGenreFilter(!showGenreFilter);
              setShowLanguageFilter(false);
            }}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg"
          >
            <Tags size={20} />
            Genres
          </button>

          {/* LANGUAGE FILTER */}
          <button
            onClick={() => {
              setShowLanguageFilter(!showLanguageFilter);
              setShowGenreFilter(false);
            }}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg"
          >
            <Globe size={20} />
            Language
          </button>

          {/* GENRE DROPDOWN */}
          {showGenreFilter && (
            <div className="absolute top-12 left-0 w-64 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl z-50 p-4 max-h-96 overflow-y-auto">
              <h3 className="text-lg font-semibold mb-3 border-b border-gray-700 pb-2">
                Select Genre
              </h3>

              <button
                onClick={() => {
                  setSelectedGenre('');
                  setShowGenreFilter(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg mb-2 ${
                  selectedGenre === ''
                    ? 'bg-red-600 text-white'
                    : 'hover:bg-gray-800 text-gray-300'
                }`}
              >
                All Genres
              </button>

              {genres.map((genre) => (
                <button
                  key={genre.id}
                  onClick={() => {
                    setSelectedGenre(genre.id);
                    setShowGenreFilter(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg ${
                    selectedGenre === genre.id
                      ? 'bg-red-600 text-white'
                      : 'hover:bg-gray-800 text-gray-300'
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          )}

          {/* LANGUAGE DROPDOWN */}
          {showLanguageFilter && (
            <div className="absolute top-12 left-[120px] w-64 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl z-50 p-4">
              <h3 className="text-lg font-semibold mb-3 border-b border-gray-700 pb-2">
                Select Language
              </h3>

              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setShowLanguageFilter(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg ${
                    language === lang.code
                      ? 'bg-red-600 text-white'
                      : 'hover:bg-gray-800 text-gray-300'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* TITLE */}
        <div className="flex-1 text-center">
          <h1 className="text-4xl font-bold mb-2">Upcoming Releases</h1>
          
        </div>

        <div className="w-24" />
      </div>

      {/* MOVIES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => {
              navigate(`/releases/${movie.id}`);
              window.scrollTo(0, 0);
            }}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition cursor-pointer"
          >
             {movie.poster_path ? ( 
            <img
              src={ image_base_url + movie.poster_path }
              alt={movie.title}
              className="w-full aspect-[2/3] object-cover"
            />  ) : (
                  <div className="bg-black rounded-xl border border-gray-700 w-full aspect-[2/3]" />
            ) }
            <div className="p-4">
              <h3 className="font-bold truncate">{movie.title}</h3>
              <p className="text-sm text-gray-400">{movie.release_date}</p>
            </div>
          </div>
        ))}
      </div>

      {movies.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          No upcoming releases found.
        </div>
      )}
    </div>
  );
};

export default Releases;

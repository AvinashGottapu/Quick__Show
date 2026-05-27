import React, { useState, useEffect } from "react";
import {
  MapPin,
  Search,
  Loader,
  Star,
  Navigation,
  Phone,
  Globe,
  Film,
  Clock,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --primary: #e63950;
    --primary-dim: rgba(230,57,80,0.15);
    --bg: #0a0a0f;
    --card: #13131c;
    --card-border: rgba(255,255,255,0.07);
    --text: #f0f0f0;
    --muted: #6b6b80;
    --accent: #ff9f1c;
  }

  .theaters-root {
    min-height: 100vh;
    padding: 6rem 1.5rem 4rem;
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
  }

  .theaters-title {
    font-family: 'Bebas Neue', sans-serif;
    text-align: center;
    font-size: clamp(3rem,8vw,5rem);
    letter-spacing: 0.08em;
    margin-bottom: 2rem;
  }

  .theaters-title span {
    color: var(--primary);
  }

  .search-wrap {
    display: flex;
    justify-content: center;
    margin-bottom: 2rem;
  }

  .search-form {
    width: 100%;
    max-width: 500px;
    display: flex;
    overflow: hidden;
    border-radius: 12px;
    border: 1px solid var(--card-border);
    background: var(--card);
  }

  .search-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: white;
    padding: 0.9rem 1rem;
  }

  .search-btn {
    border: none;
    background: var(--primary);
    color: white;
    padding: 0 1.2rem;
    cursor: pointer;
  }

  .status-line {
    text-align: center;
    color: var(--muted);
    margin-bottom: 2rem;
    font-size: 0.9rem;
  }

  .loading-wrap {
    height: 300px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
    justify-content: center;
  }

  .spin {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .error-box {
    max-width: 450px;
    margin: auto;
    background: rgba(230,57,80,0.1);
    border: 1px solid rgba(230,57,80,0.3);
    padding: 1rem;
    border-radius: 12px;
    text-align: center;
    color: #ff8798;
  }

  .theaters-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(320px,1fr));
    gap: 1.5rem;
    max-width: 1200px;
    margin: auto;
  }

  .theater-card {
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: 16px;
    overflow: hidden;
    transition: 0.3s;
  }

  .theater-card:hover {
    transform: translateY(-5px);
    border-color: rgba(230,57,80,0.25);
  }

  .card-body {
    padding: 1.25rem;
  }

  .card-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    margin-bottom: 0.8rem;
    letter-spacing: 0.04em;
  }

  .card-address {
    display: flex;
    gap: 0.5rem;
    color: #999;
    font-size: 0.85rem;
    margin-bottom: 0.6rem;
  }

  .card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  .meta-pill {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    font-size: 0.72rem;
    padding: 0.3rem 0.7rem;
    border-radius: 20px;
    background: rgba(255,255,255,0.05);
    color: var(--muted);
  }

  .rating {
    background: rgba(255,159,28,0.1);
    color: var(--accent);
  }

  .card-actions {
    display: flex;
    gap: 0.7rem;
    margin-top: 1.2rem;
  }

  .btn-maps,
  .btn-showtimes {
    flex: 1;
    border: none;
    border-radius: 8px;
    padding: 0.75rem;
    font-size: 0.8rem;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.4rem;
    text-decoration: none;
  }

  .btn-maps {
    background: transparent;
    border: 1px solid var(--card-border);
    color: var(--muted);
  }

  .btn-showtimes {
    background: var(--primary);
    color: white;
  }
`;

const Theaters = () => {
  const navigate = useNavigate();

  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchCity, setSearchCity] = useState("");
  const [location, setLocation] = useState(null);

  const fetchTheaters = async ({ lat, lon, city }) => {
    try {
      setLoading(true);
      setError(null);

      const params = {};

      if (city) params.city = city.trim();
      else {
        params.lat = lat;
        params.lon = lon;
      }

      const apiBaseUrl =
        import.meta.env.VITE_API_URL || "http://localhost:3000";

      const { data } = await axios.get(
        `${apiBaseUrl}/api/theater/nearby`,
        { params }
      );

      setTheaters(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch theaters.");
      setTheaters([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation({
          lat: coords.latitude,
          lon: coords.longitude,
        });

        fetchTheaters({
          lat: coords.latitude,
          lon: coords.longitude,
        });
      },
      () => {
        setLoading(false);
        setError("Location access denied.");
      }
    );
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchCity.trim()) return;

    fetchTheaters({ city: searchCity });
  };

  return (
    <>
      <style>{style}</style>

      <div className="theaters-root">
        <h1 className="theaters-title">
          THEATERS <span>NEARBY</span>
        </h1>

        <div className="search-wrap">
          <form className="search-form" onSubmit={handleSearch}>
            <input
              className="search-input"
              type="text"
              placeholder="Search by city..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
            />

            <button className="search-btn">
              {loading ? (
                <Loader size={18} className="spin" />
              ) : (
                <Search size={18} />
              )}
            </button>
          </form>
        </div>

        <p className="status-line">
          {location
            ? "Showing theaters near your location"
            : "Search theaters by city"}
        </p>

        {loading ? (
          <div className="loading-wrap">
            <Loader size={40} className="spin" />
            <span>Loading theaters...</span>
          </div>
        ) : error ? (
          <div className="error-box">{error}</div>
        ) : (
          <div className="theaters-grid">
            {theaters.map((theater) => (
              <div className="theater-card" key={theater.cinema_id}>
                <div className="card-body">
                  <h2 className="card-name">
                    {theater.cinema_name}
                  </h2>

                  <div className="card-address">
                    <MapPin size={14} />
                    {theater.address}
                  </div>

                  <div className="card-meta">
                    {theater.rating !== "N/A" && (
                      <div className="meta-pill rating">
                        <Star size={12} />
                        {theater.rating}
                      </div>
                    )}

                    {theater.distance && (
                      <div className="meta-pill">
                        <Navigation size={12} />
                        {theater.distance} km
                      </div>
                    )}

                    <div className="meta-pill">
                      <Clock size={12} />
                      Open Today
                    </div>
                  </div>

                  <div className="card-actions">
                    <a
                      className="btn-maps"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${theater.cinema_name} ${theater.address}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin size={13} />
                      Maps
                    </a>

                    <button
                      className="btn-showtimes"
                      onClick={() =>
                        navigate(
                          `/theater-shows/${theater.city}`,
                          {
                            state: { theater },
                          }
                        )
                      }
                    >
                      <Film size={13} />
                      View Showtimes
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Theaters;
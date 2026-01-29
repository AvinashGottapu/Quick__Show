import React, { useState } from "react";

/* 🔹 Dummy Theaters (Frontend Only) */
const DUMMY_THEATERS = [
  {
    cinema_id: "1",
    cinema_name: "PVR Cinemas",
    address: "Forum Mall, Kukatpally",
    city: "Hyderabad",
    state: "Telangana",
    postcode: "500072",
    distance: "2.4",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800",
  },
  {
    cinema_id: "2",
    cinema_name: "INOX Movies",
    address: "GVK One Mall, Banjara Hills",
    city: "Hyderabad",
    state: "Telangana",
    postcode: "500034",
    distance: "4.1",
    image:
      "https://images.unsplash.com/photo-1517604931442-710ce95bd748?auto=format&fit=crop&q=80&w=800",
  },
  {
    cinema_id: "3",
    cinema_name: "AMB Cinemas",
    address: "Gachibowli",
    city: "Hyderabad",
    state: "Telangana",
    postcode: "500032",
    distance: "6.8",
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=800",
  },
  {
    cinema_id: "4",
    cinema_name: "Cinepolis",
    address: "Manjeera Mall, Kukatpally",
    city: "Hyderabad",
    state: "Telangana",
    postcode: "500072",
    distance: "3.2",
    image:
      "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?auto=format&fit=crop&q=80&w=800",
  },
];

const Theaters = () => {
  const [theaters] = useState(DUMMY_THEATERS);

  return (
    <div className="min-h-screen pt-24 px-6 md:px-16 lg:px-36 text-white">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Theaters Nearby
      </h1>

      <p className="text-center text-gray-400 mb-8 -mt-6 text-sm">
        Showing popular theaters near you
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {theaters.map((theater) => (
          <div
            key={theater.cinema_id}
            className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/20 hover:scale-105 transition-transform duration-300"
          >
            {/* Image */}
            <div className="relative h-48 mb-4">
              <img
                src={theater.image}
                alt={theater.cinema_name}
                className="w-full h-full object-cover rounded-md bg-gray-900"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=600";
                }}
              />

              <span className="absolute top-2 right-2 text-xs bg-black/70 text-white px-2 py-1 rounded-full border border-white/20">
                {theater.distance} km
              </span>
            </div>

            {/* Info */}
            <h2 className="text-xl font-bold mb-2">
              {theater.cinema_name}
            </h2>

            <p className="text-gray-300 mb-2 truncate">
              {theater.address}
            </p>

            <p className="text-gray-400 text-sm">
              {theater.city}, {theater.state} {theater.postcode}
            </p>

            {/* Actions */}
            <div className="mt-4 flex justify-between items-center">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  theater.cinema_name + " " + theater.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary text-sm hover:underline"
              >
                View on Maps
              </a>

              <button className="bg-primary/20 text-primary px-4 py-2 rounded text-sm hover:bg-primary/30 transition">
                View Showtimes
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Theaters;

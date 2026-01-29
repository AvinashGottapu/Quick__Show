import React, { useState } from "react";
import { dummyTrailers } from "../assets/assets";
import BlurCircle from "./BlurCircle";
import { PlayCircleIcon } from "lucide-react";

const TrailerSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  // Convert normal YouTube URL → embed URL
  const getEmbedUrl = (url) => {
    if (!url) return "";
    if (url.includes("embed")) return url;

    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 py-20 overflow-hidden">
      <p className="text-gray-300 font-medium text-lg max-w-[960px] mx-auto">
        Trailers
      </p>

      {/* VIDEO SECTION */}
      <div className="relative mt-6 max-w-[960px] mx-auto aspect-video">
        <BlurCircle top="-100px" right="-100px" />

        {/* Thumbnail Overlay */}
        {!isPlaying ? (
          <div
            className="absolute inset-0 z-10 cursor-pointer group"
            onClick={() => setIsPlaying(true)}
          >
            <img
              src={currentTrailer.image}
              alt="Trailer Thumbnail"
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircleIcon className="w-20 h-20 text-white opacity-90 group-hover:scale-110 transition" />
            </div>
          </div>
        ) : (
          <iframe
            src={`${getEmbedUrl(currentTrailer.videoUrl)}?autoplay=1&mute=1&controls=1`}
            title="Trailer"
            className="w-full h-full rounded-lg"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>

      {/* TRAILER THUMBNAILS */}
      <div className="grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
        {dummyTrailers.map((trailer) => (
          <div
            key={trailer.image}
            className="relative cursor-pointer hover:-translate-y-1 transition duration-300"
            onClick={() => {
              setCurrentTrailer(trailer);
              setIsPlaying(false);
            }}
          >
            <img
              src={trailer.image}
              alt="Trailer"
              className="rounded-lg w-full h-full object-cover brightness-75"
            />
            <PlayCircleIcon
              strokeWidth={1.6}
              className="absolute top-1/2 left-1/2 w-6 h-6 md:w-8 md:h-8 text-white transform -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrailerSection;

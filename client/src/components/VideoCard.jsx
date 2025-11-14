import React from "react";
import { useNavigate } from "react-router-dom";

export default function VideoCard({ _id, title, description, videoUrl, progress }) {
  const navigate = useNavigate();

  const handleClick = () => {
    // ✅ Navigate to Course Details page using the course _id
    navigate(`/courses/${_id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-white/90 dark:bg-[#3b2414]/80 border border-[#d2b48c] dark:border-[#6a4a2b]
      rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:scale-[1.02]"
    >
      {/* 🎥 Thumbnail or YouTube Preview */}
      <div className="relative group w-full h-48 bg-black">
        {videoUrl ? (
          // ✅ Show YouTube thumbnail instead of loading the full video
          <img
            src={`https://img.youtube.com/vi/${extractYouTubeId(videoUrl)}/hqdefault.jpg`}
            alt={title}
            className="w-full h-full object-cover rounded-t-xl opacity-90 group-hover:opacity-100 transition duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-5xl text-gray-400 dark:text-[#b9936c]">
            🎬
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition">
          <button className="text-4xl text-white">▶️</button>
        </div>
      </div>

      {/* 📘 Course Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-brown-dark dark:text-[#f5e3c3] mb-2">
          {title}
        </h3>
        <p className="text-gray-700 dark:text-[#f1d6a9] text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* 📊 Progress Bar */}
        <div className="w-full bg-[#ead5b4] dark:bg-[#5a3a23] rounded-full h-3 overflow-hidden shadow-inner">
          <div
            className="bg-[#8b4513] dark:bg-[#e6b17e] h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-600 dark:text-[#e7caa1] mt-2 text-right">
          {progress}% complete
        </p>
      </div>
    </div>
  );
}

// 🔍 Helper to extract YouTube ID from the playlist/video URL
function extractYouTubeId(url) {
  const regex =
    /(?:v=|\/)([0-9A-Za-z_-]{11})(?:\?|&|$)/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

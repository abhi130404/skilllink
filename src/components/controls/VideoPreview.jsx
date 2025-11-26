import React, { useEffect, useState } from "react";

const VideoPreview = ({ url }) => {
  const [thumbnail, setThumbnail] = useState("");

  // Extract YouTube Thumbnail
  const getYouTubeThumbnail = (videoUrl) => {
    try {
      const urlObj = new URL(videoUrl);
      let id = urlObj.searchParams.get("v");

      // For youtu.be links
      if (!id && urlObj.hostname.includes("youtu.be")) {
        id = urlObj.pathname.substring(1);
      }

      if (id) {
        return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
      }
    } catch (e) {
      return "";
    }
  };

  // For other video links → try to generate blurred background
  useEffect(() => {
    const ytThumb = getYouTubeThumbnail(url);
    if (ytThumb) {
      setThumbnail(ytThumb);
    } else {
      // Non-YouTube Fallback => random static thumbnail
      setThumbnail(
        "https://via.placeholder.com/400x250?text=Video+Preview"
      );
    }
  }, [url]);

  return (
    <div
      onClick={() => window.open(url, "_blank")}
      className="w-full cursor-pointer group relative overflow-hidden rounded-xl shadow-lg border"
    >
      <img
        src={thumbnail}
        alt="video thumbnail"
        className="w-full h-48 object-cover transition-all duration-300 group-hover:scale-105"
      />

      {/* Play Icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-black bg-opacity-50 rounded-full p-4 group-hover:bg-opacity-60 transition">
          <svg
            className="w-10 h-10 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default VideoPreview;

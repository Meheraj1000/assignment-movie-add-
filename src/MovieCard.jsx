// src/components/MovieCard.jsx
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  // Safe fallbacks
  const poster =
    movie.movie || "https://via.placeholder.com/300x400?text=No+Image";
  const title = movie.title || "Untitled Movie";
  const rating = movie.rating ?? "N/A";
  const duration = movie.duration || "Unknown";
  const year = movie.year || "N/A";
  const summary = movie.summary || "No summary available.";
  const genreList = movie.genre?.split(",") || ["Uncategorized"];

  return (
    <div
      onClick={() => navigate(`/movies/${movie._id}`)}
      className="relative cursor-pointer group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 
                 rounded-3xl shadow-xl overflow-hidden transform transition duration-500 
                 hover:scale-[1.02] hover:shadow-2xl hover:-rotate-1 border border-gray-200 dark:border-gray-700"
    >
      {/* Poster */}
      <div className="relative h-80 w-full overflow-hidden">
        <img
          src={poster}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://via.placeholder.com/300x400?text=No+Image";
          }}
        />

        {/* Rating badge */}
        <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-yellow-600 
                        text-black font-bold px-3 py-1 rounded-full shadow-md text-xs sm:text-sm">
          ⭐ {rating}/5
        </div>

        {/* Overlay with summary */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end">
          <div className="backdrop-blur-md bg-black/50 text-white p-4 w-full">
            <p className="text-sm leading-relaxed line-clamp-3">{summary}</p>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-5 flex flex-col h-56 justify-between">
        {/* Title */}
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 truncate">
          {title}
        </h2>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {genreList.map((g, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
            >
              {g.trim()}
            </span>
          ))}
        </div>

        {/* Meta info */}
        <div className="text-gray-700 dark:text-gray-300 text-sm mt-3 space-y-1">
          <p>
            <span className="font-semibold">⏳ Duration:</span> {duration} min
          </p>
          <p>
            <span className="font-semibold">📅 Release:</span> {year}
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/movies/${movie._id}`);
          }}
          className="mt-4 w-full bg-gradient-to-r from-indigo-500 via-blue-600 to-purple-600 
                     hover:from-indigo-600 hover:via-blue-700 hover:to-purple-700 
                     text-white font-semibold py-2.5 rounded-2xl shadow-md transition-all 
                     duration-300 hover:shadow-xl"
        >
          🎟 See Details
        </button>
      </div>
    </div>
  );
};

export default MovieCard;

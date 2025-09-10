import React, { useEffect, useState } from "react";

const RecentlyViewed = () => {
  const [recentMovies, setRecentMovies] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    setRecentMovies(stored);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Recently Viewed Movies</h2>
      {recentMovies.length === 0 ? (
        <p>No recently viewed movies yet.</p>
      ) : (
        <ul className="space-y-2">
          {recentMovies.map((movie, idx) => (
            <li
              key={idx}
              className="p-3 border rounded shadow hover:bg-gray-100 transition"
            >
              {movie.title} ({movie.genre})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentlyViewed;

// UpcomingMovies.jsx
import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

const UpcomingMovies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://assignment-10-server-side-omega.vercel.app/upcoming")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <Header />
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center mb-6">🎬 Upcoming Movies</h1>
        {movies.length === 0 ? (
          <p className="text-center text-gray-500">No upcoming movies available.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {movies.map((movie) => (
              <div
                key={movie._id}
                className="border rounded-lg shadow-lg p-4 bg-white"
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-60 object-cover rounded"
                />
                <h2 className="text-xl font-semibold mt-3">{movie.title}</h2>
                <p className="text-gray-600">{movie.releaseDate}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default UpcomingMovies;

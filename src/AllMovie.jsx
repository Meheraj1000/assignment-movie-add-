import React from 'react';
import Header from './Header';
import Footer from './Footer';
import MovieCard from './MovieCard';
import { useLoaderData, Link } from 'react-router-dom';

const AllMovie = () => {
  const data = useLoaderData() || [];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 🔹 Header */}
      <Header />

      {/* 🔹 Hero Banner */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 py-12 text-center text-white shadow-md">
        <h1 className="text-4xl md:text-5xl font-extrabold">All Movies 🎥</h1>
        <p className="mt-3 text-lg opacity-90">
          Browse through our full collection of films and add to your favorites.
        </p>
      </div>

      {/* 🔹 Movie Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-10">
        {data.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <p className="text-xl text-gray-500 dark:text-gray-400 mb-4">
              No movies found.
            </p>
            <Link
              to="/"
              className="px-5 py-2 bg-yellow-400 text-gray-900 rounded-md font-semibold hover:bg-yellow-500 transition"
            >
              ← Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.map((movie) => (
              <div
                key={movie._id}
                className="transform hover:scale-105 transition duration-300"
              >
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 🔹 Footer */}
      <Footer />
    </div>
  );
};

export default AllMovie;

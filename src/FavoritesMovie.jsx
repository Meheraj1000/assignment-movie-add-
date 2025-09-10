import React, { useEffect, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import Swal from 'sweetalert2';
import { useAuth } from './AuthProvider';
import { FaTrash, FaUndo, FaHeart } from 'react-icons/fa';

const FavoritesMovie = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [removedMovies, setRemovedMovies] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(favs);
    setLoading(false);
  }, [user]);

  // Remove from favorites
  const toggleFavorite = (movie) => {
    const isFav = favorites.some(m => m._id === movie._id);
    if (isFav) {
      const updatedFavs = favorites.filter(m => m._id !== movie._id);
      setFavorites(updatedFavs);
      setRemovedMovies([movie, ...removedMovies]);
      localStorage.setItem("favorites", JSON.stringify(updatedFavs));
      Swal.fire('❌ Removed!', `${movie.title} removed from favorites.`, 'success');
    }
  };

  // Add back removed movie
  const handleAddBack = (movieId) => {
    const movie = removedMovies.find(m => m._id === movieId);
    if (!movie) return;
    const updatedFavorites = [movie, ...favorites];
    setFavorites(updatedFavorites);
    setRemovedMovies(removedMovies.filter(m => m._id !== movieId));
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    Swal.fire('✅ Added!', `${movie.title} added back to favorites.`, 'success');
  };

  // Delete permanently
  const handleDeleteCompletely = (movieId) => {
    const movie = removedMovies.find(m => m._id === movieId);
    if (!movie) return;
    setRemovedMovies(removedMovies.filter(m => m._id !== movieId));
    setHistory([movie, ...history]);
    Swal.fire('🗑️ Deleted!', `${movie.title} deleted permanently.`, 'success');
  };

  // Clear all removed
  const handleClearRemoved = () => {
    if (!removedMovies.length) return;
    setHistory([...removedMovies, ...history]);
    setRemovedMovies([]);
    Swal.fire('🧹 Cleared!', `All removed movies moved to history.`, 'success');
  };

  if (loading) return <div className="text-center p-10 text-xl">Loading...</div>;

  const MovieCard = ({ movie, actions }) => (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-1 hover:shadow-2xl transition duration-300">
      <img
        src={movie.poster || movie.movie}
        alt={movie.title}
        className="w-full h-56 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold">{movie.title}</h2>
        {movie.rating && <p className="text-yellow-500 font-semibold">⭐ {movie.rating}/5</p>}
        <div className="mt-3 flex gap-2">{actions}</div>
      </div>
    </div>
  );

  return (
    <>
      <Header />

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 py-10 text-center text-white">
        <h1 className="text-4xl font-extrabold">❤️ My Favorite Movies</h1>
        <p className="opacity-80 mt-2">Manage your movie list easily with add/remove and history tracking</p>
      </div>

      <div className="p-6 max-w-7xl mx-auto space-y-12">
        {/* Favorites */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <FaHeart className="text-red-500" /> Favorite Movies
          </h2>
          {favorites.length ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {favorites.map(movie => (
                <MovieCard
                  key={movie._id}
                  movie={movie}
                  actions={
                    <button
                      className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg shadow"
                      onClick={() => toggleFavorite(movie)}
                    >
                      ★ Remove
                    </button>
                  }
                />
              ))}
            </div>
          ) : (
            <div className="bg-gray-100 dark:bg-gray-700 p-8 rounded-xl text-center shadow">
              <p className="text-gray-600 dark:text-gray-300">No favorite movies found!</p>
            </div>
          )}
        </section>

        {/* Removed Movies */}
        {removedMovies.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">🗂️ Removed Movies</h2>
              <button
                onClick={handleClearRemoved}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500 text-black dark:text-white rounded-lg"
              >
                Clear All
              </button>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {removedMovies.map(movie => (
                <MovieCard
                  key={movie._id}
                  movie={movie}
                  actions={
                    <>
                      <button
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg shadow flex items-center justify-center gap-1"
                        onClick={() => handleAddBack(movie._id)}
                      >
                        <FaUndo /> Add Back
                      </button>
                      <button
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg shadow flex items-center justify-center gap-1"
                        onClick={() => handleDeleteCompletely(movie._id)}
                      >
                        <FaTrash /> Delete
                      </button>
                    </>
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* Deleted History */}
        {history.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">🕑 Deleted Movie History</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {history.map(movie => (
                <MovieCard
                  key={movie._id}
                  movie={{ ...movie, summary: "Deleted permanently" }}
                  actions={null}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </>
  );
};

export default FavoritesMovie;

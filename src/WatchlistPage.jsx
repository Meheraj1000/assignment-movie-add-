import { useWatchlist } from "./useWatchlist";
import MovieCard from "./MovieCard";
import Header from "./Header";
import Footer from "./Footer";

const WatchlistPage = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  if (!watchlist || watchlist.length === 0) {
    return (
      <>
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076500.png"
            alt="Empty Watchlist"
            className="w-40 h-40 mb-6 opacity-80"
          />
          <h2 className="text-2xl font-bold mb-3">
            📭 Your Watchlist is Empty
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-md mb-6">
            You haven’t added any movies to your watchlist yet.  
            Browse and add movies you want to watch later!
          </p>
          <a
            href="/allMovie"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl shadow-lg transition"
          >
            ➕ Explore Movies
          </a>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
          🎬 My Watchlist
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {watchlist.map((movie) => (
            <div
              key={movie._id}
              className="flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              {/* MovieCard */}
              <MovieCard movie={movie} />

              {/* Remove button */}
              <div className="p-4 flex justify-center border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => removeFromWatchlist(movie._id)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-xl transition"
                >
                  🗑 Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default WatchlistPage;

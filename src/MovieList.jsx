import { useState, useEffect, useMemo } from "react";
import MovieCard from "./MovieCard";
import Header from "./Header";
import Footer from "./Footer";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [genre, setGenre] = useState("All");
  const [rating, setRating] = useState("All");
  const [year, setYear] = useState("All");
  const [sort, setSort] = useState("Latest");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://assignment-10-server-side-omega.vercel.app/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  const genres = useMemo(() => {
    const g = new Set();
    movies.forEach((m) => g.add(m.genre));
    return ["All", ...g];
  }, [movies]);

  const years = useMemo(() => {
    const y = new Set();
    movies.forEach((m) => y.add(m.year));
    return ["All", ...Array.from(y).sort((a, b) => b - a)];
  }, [movies]);

  const filteredMovies = movies.filter((movie) => {
    const matchSearch =
      !search ||
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
      movie.genre.toLowerCase().includes(search.toLowerCase());

    return (
      matchSearch &&
      (genre === "All" || movie.genre === genre) &&
      (rating === "All" || movie.rating >= parseInt(rating)) &&
      (year === "All" || movie.year === parseInt(year))
    );
  });

  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sort === "Latest") return b.year - a.year;
    if (sort === "Popular") return (b.popularity || 0) - (a.popularity || 0);
    if (sort === "Highest Rated") return b.rating - a.rating;
    return 0;
  });

  const suggestions = search
    ? Array.from(
        new Set(
          movies
            .map((m) => [m.title, m.genre])
            .flat()
            .filter((txt) => txt?.toLowerCase().includes(search.toLowerCase()))
        )
      ).slice(0, 5)
    : [];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <div className="relative h-52 md:h-64 bg-gradient-to-r from-indigo-900 to-purple-700 flex items-center justify-center text-center text-white">
        <h1 className="text-3xl md:text-4xl font-extrabold">
          🎬 Explore & Discover Movies
        </h1>
        <p className="absolute bottom-4 text-sm opacity-80">
          Find your next favorite movie by genre, rating, or year
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Search */}
        <div className="relative max-w-lg mx-auto mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search by title or genre..."
            className="w-full px-5 py-3 border rounded-full shadow focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          {suggestions.length > 0 && (
            <ul className="absolute w-full bg-white border rounded-lg shadow mt-1 z-10">
              {suggestions.map((s, i) => (
                <li
                  key={i}
                  onClick={() => setSearch(s)}
                  className="px-4 py-2 hover:bg-indigo-50 cursor-pointer"
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 mb-10">
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="p-3 rounded-xl border shadow-md hover:shadow-lg transition"
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="p-3 rounded-xl border shadow-md hover:shadow-lg transition"
          >
            <option value="All">All Ratings</option>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                ⭐ {r}+
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="p-3 rounded-xl border shadow-md hover:shadow-lg transition"
          >
            {years.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="p-3 rounded-xl border shadow-md hover:shadow-lg transition"
          >
            <option value="Latest">Latest</option>
            <option value="Popular">Popular</option>
            <option value="Highest Rated">Highest Rated</option>
          </select>
        </div>

        {/* Movie Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-64 bg-gray-200 animate-pulse rounded-lg"
              ></div>
            ))}
          </div>
        ) : sortedMovies.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sortedMovies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076503.png"
              alt="No movies"
              className="w-32 mx-auto mb-6 opacity-70"
            />
            <p className="text-gray-600 text-xl">❌ No movies found</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default MovieList;

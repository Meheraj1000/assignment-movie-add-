import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

const RecommendedMovies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://assignment-10-server-side-omega.vercel.app/movies")
      .then(res => res.json())
      .then(data =>
        setMovies(data.sort((a,b) => b.rating - a.rating).slice(0,6))
      );
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-4">🔥 Recommended Movies</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map(m => <MovieCard key={m._id} movie={m} />)}
      </div>
    </div>
  );
};

export default RecommendedMovies;

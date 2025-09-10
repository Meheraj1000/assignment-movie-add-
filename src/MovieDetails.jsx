import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "./AuthProvider";
import { useWatchlist } from "./useWatchlist";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState("");
  const [userRating, setUserRating] = useState(5);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [topMovies, setTopMovies] = useState([]);

  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToWatchlist, isInWatchlist } = useWatchlist();

  useEffect(() => {
    fetch(`https://assignment-10-server-side-omega.vercel.app/movies/${id}`)
      .then(res => res.json())
      .then(data => {
        setMovie(data);
        setReviews(data.reviews || []);
        setLikes(data.likes || 0);
        setDislikes(data.dislikes || 0);
        setLoading(false);

        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
        setIsFavorite(favorites.some(m => m._id === data._id));
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

    fetch(`https://assignment-10-server-side-omega.vercel.app/movies`)
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a, b) => b.rating - a.rating).slice(0, 5);
        setTopMovies(sorted);
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleAddReview = () => {
    if (!user) {
      Swal.fire("Error", "You must be logged in to post a review.", "error");
      return;
    }
    if (!userReview.trim()) return;

    const newReview = {
      id: Date.now(),
      user: user.displayName || user.email,
      text: userReview,
      rating: userRating,
    };

    setReviews([newReview, ...reviews]);
    setUserReview("");
    setUserRating(5);
    Swal.fire("Success!", "Your review has been added.", "success");
    toast.success("Your review has been added!");
  };

  const handleLike = () => {
    setLikes(likes + 1);
    Swal.fire({ icon: "success", title: "Thanks!", text: "You liked this movie 👍", timer: 1500, showConfirmButton: false });
    toast.success("You liked this movie 👍");
  };

  const handleDislike = () => {
    setDislikes(dislikes + 1);
    Swal.fire({ icon: "info", title: "Feedback noted", text: "You disliked this movie 👎", timer: 1500, showConfirmButton: false });
    toast.info("You disliked this movie 👎");
  };

  const handleDelete = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(result => {
      if (result.isConfirmed) {
        fetch(`https://assignment-10-server-side-omega.vercel.app/movies/${id}`, { method: "DELETE" })
          .then(() => {
            Swal.fire("Deleted!", "The movie has been deleted.", "success");
            toast.success("Movie deleted successfully!");
            navigate("/allMovie");
          })
          .catch(err => console.error(err));
      }
    });
  };

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    let updatedFavorites;

    if (isFavorite) {
      updatedFavorites = favorites.filter(m => m._id !== movie._id);
      setIsFavorite(false);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      toast.info(`${movie.title} removed from favorites!`);
    } else {
      updatedFavorites = [...favorites, movie];
      setIsFavorite(true);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      toast.success(`${movie.title} added to favorites!`);
    }
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    let shareUrl = "";

    if(platform === "facebook") shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    if(platform === "twitter") shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=Check out this movie!`;
    if(platform === "whatsapp") shareUrl = `https://api.whatsapp.com/send?text=Check out this movie: ${url}`;

    window.open(shareUrl, "_blank");
    toast.info(`Sharing on ${platform.toUpperCase()}`);
  };

  if (loading) return <div className="text-center mt-20 text-xl">Loading...</div>;
  if (!movie) return <div className="text-center mt-20 text-xl">Movie not found!</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
      className="p-8 max-w-6xl mx-auto space-y-10"
    >
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Movie Header */}
      <motion.div className="flex flex-col md:flex-row gap-10" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
        <img src={movie.movie} alt={movie.title} className="w-full md:w-1/3 rounded-3xl shadow-lg object-cover hover:scale-105 transition-transform duration-300" />
        <div className="flex-1 space-y-4 bg-white/70 backdrop-blur-md p-6 rounded-3xl shadow-lg">
          <h1 className="text-4xl font-bold">{movie.title}</h1>
          <div className="flex flex-wrap gap-4 text-gray-700 text-lg">
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Duration:</strong> {movie.duration} min</p>
            <p><strong>Release Year:</strong> {movie.year}</p>
            <p><strong>Rating:</strong> {"⭐".repeat(movie.rating)} ({movie.rating}/5)</p>
            {movie.cast && <p><strong>Cast:</strong> {movie.cast.join(", ")}</p>}
            {movie.crew && <p><strong>Crew:</strong> {movie.crew.join(", ")}</p>}
          </div>
          <p>{movie.summary}</p>

          {/* Likes / Dislikes */}
          <div className="flex gap-4 mt-4">
            <motion.button whileTap={{ scale: 0.9 }} onClick={handleLike} className="bg-green-500 px-4 py-1 rounded-xl text-white">👍 {likes}</motion.button>
            <motion.button whileTap={{ scale: 0.9 }} onClick={handleDislike} className="bg-red-500 px-4 py-1 rounded-xl text-white">👎 {dislikes}</motion.button>
          </div>

          {/* Movie Actions */}
          <div className="flex flex-wrap gap-4 mt-4">
            <motion.button whileHover={{ scale: 1.05 }} onClick={() => addToWatchlist(movie)} className="bg-indigo-600 px-6 py-2 rounded-2xl text-white">
              {isInWatchlist(movie._id) ? "In Watchlist" : "Add to Watchlist"}
            </motion.button>

            <motion.button whileHover={{ scale: 1.05 }} onClick={toggleFavorite} className={`px-6 py-2 rounded-2xl font-semibold text-white ${isFavorite ? "bg-yellow-400 hover:bg-yellow-500" : "bg-gray-400 hover:bg-gray-500"}`}>
              {isFavorite ? "★ Favorite" : "☆ Favorite"}
            </motion.button>

            <motion.button whileHover={{ scale: 1.05 }} onClick={handleDelete} className="bg-red-500 px-6 py-2 rounded-2xl text-white">Delete Movie</motion.button>
            <NavLink to="/allMovie" className="px-6 py-2 border rounded-2xl">Back to Movies</NavLink>
          </div>

          {/* Share Buttons */}
          <div className="flex gap-2 mt-4">
            <motion.button whileHover={{ scale: 1.05 }} onClick={() => handleShare("facebook")} className="bg-blue-600 px-4 py-1 rounded-xl text-white">Share FB</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} onClick={() => handleShare("twitter")} className="bg-blue-400 px-4 py-1 rounded-xl text-white">Share TW</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} onClick={() => handleShare("whatsapp")} className="bg-green-500 px-4 py-1 rounded-xl text-white">Share WA</motion.button>
          </div>
        </div>
      </motion.div>

      {/* Reviews */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">📝 Reviews</h2>
        <div className="flex flex-col md:flex-row gap-2">
          <input type="text" placeholder="Write your review..." value={userReview} onChange={e => setUserReview(e.target.value)} className="flex-1 p-2 border rounded-xl" />
          <select value={userRating} onChange={e => setUserRating(parseInt(e.target.value))} className="p-2 border rounded-xl">
            {[1,2,3,4,5].map(r => <option key={r} value={r}>⭐ {r}</option>)}
          </select>
          <motion.button whileHover={{ scale: 1.05 }} onClick={handleAddReview} className="bg-blue-600 px-4 py-2 rounded-xl text-white">Add Review</motion.button>
        </div>
        <div className="space-y-2 mt-4">
          {reviews.length > 0 ? reviews.map(rev => (
            <motion.div key={rev.id} whileHover={{ scale: 1.02 }} className="border p-3 rounded-xl bg-gray-50">
              <p className="font-semibold">{rev.user}</p>
              <p>{rev.text}</p>
              <p className="text-yellow-500 font-semibold">⭐ {rev.rating}</p>
            </motion.div>
          )) : <p className="text-gray-500">No reviews yet. Be the first!</p>}
        </div>
      </div>

      {/* Top 5 Movies */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">🏆 Top 5 Movies by Rating</h2>
        <ol className="list-decimal list-inside space-y-1">
          {topMovies.map(m => (
            <motion.li key={m._id} whileHover={{ scale: 1.03 }} className="flex justify-between bg-gray-100 p-2 rounded-xl">
              <span>{m.title}</span>
              <span>⭐ {m.rating}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
};

export default MovieDetails;

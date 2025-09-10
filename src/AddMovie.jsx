import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Swal from "sweetalert2";
import { FaStar } from "react-icons/fa";

const AddMovie = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleAddMovie = (e) => {
    e.preventDefault();
    const form = e.target;
    const movie = form.movie.value;
    const title = form.title.value;
    const genre = form.genre.value;
    const minutes = form.minutes.value;
    const year = form.year.value;
    const summary = form.summary.value;

    // Validation
    if (!movie.match(/^https?:\/\/\S+$/))
      return Swal.fire("Error!", "Movie Poster must be a valid URL.", "error");
    if (title.length < 2)
      return Swal.fire("Error!", "Movie Title must be at least 2 characters.", "error");
    if (!genre) return Swal.fire("Error!", "Please select a genre.", "error");
    if (minutes < 60) return Swal.fire("Error!", "Duration must be at least 60 minutes.", "error");
    if (!year) return Swal.fire("Error!", "Please select a release year.", "error");
    if (rating < 1 || rating > 5) return Swal.fire("Error!", "Rating must be between 1 and 5.", "error");
    if (summary.length < 10) return Swal.fire("Error!", "Summary must be at least 10 characters.", "error");

    const movieData = { movie, title, genre, minutes, year, rating, summary };

    fetch("https://assignment-10-server-side-omega.vercel.app/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movieData),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire("Success!", "Movie added successfully!", "success");
        form.reset();
        setRating(0);
      })
      .catch(() => Swal.fire("Error!", "An error occurred. Please try again.", "error"));
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-r from-purple-200 via-pink-200 to-red-200 py-10">
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-3xl shadow-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-8 text-purple-700">
            Add a New Movie
          </h1>
          <form onSubmit={handleAddMovie} className="flex flex-col gap-6">
            {/* Poster & Title */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="label">
                  <span className="label-text font-semibold">Movie Poster URL:</span>
                </label>
                <input
                  type="text"
                  name="movie"
                  placeholder="Enter poster URL"
                  className="input input-bordered w-full hover:border-purple-500 focus:ring focus:ring-purple-300"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="label">
                  <span className="label-text font-semibold">Movie Title:</span>
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter movie title"
                  className="input input-bordered w-full hover:border-purple-500 focus:ring focus:ring-purple-300"
                  required
                />
              </div>
            </div>

            {/* Genre & Duration */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="label">
                  <span className="label-text font-semibold">Genre:</span>
                </label>
                <select
                  name="genre"
                  className="input input-bordered w-full hover:border-purple-500 focus:ring focus:ring-purple-300"
                  required
                >
                  <option value="">Select Genre</option>
                  <option value="comedy">Comedy</option>
                  <option value="drama">Drama</option>
                  <option value="horror">Horror</option>
                  <option value="action">Action</option>
                  <option value="romance">Romance</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="label">
                  <span className="label-text font-semibold">Duration (minutes):</span>
                </label>
                <input
                  type="number"
                  name="minutes"
                  min="60"
                  placeholder="Enter duration"
                  className="input input-bordered w-full hover:border-purple-500 focus:ring focus:ring-purple-300"
                  required
                />
              </div>
            </div>

            {/* Year & Rating */}
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1">
                <label className="label">
                  <span className="label-text font-semibold">Release Year:</span>
                </label>
                <select
                  name="year"
                  className="input input-bordered w-full hover:border-purple-500 focus:ring focus:ring-purple-300"
                  required
                >
                  <option value="">Select Year</option>
                  {[2024, 2023, 2022, 2021, 2020].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              {/* Star Rating */}
              <div className="flex-1 flex flex-col items-start">
                <label className="label">
                  <span className="label-text font-semibold">Rating:</span>
                </label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      size={30}
                      className={`cursor-pointer transition-transform duration-200 ${
                        star <= (hoverRating || rating) ? "text-yellow-400" : "text-gray-300"
                      }`}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">Movie Summary:</span>
              </label>
              <textarea
                name="summary"
                placeholder="Enter a brief summary"
                className="textarea textarea-bordered w-full hover:border-purple-500 focus:ring focus:ring-purple-300"
                required
              ></textarea>
            </div>

            {/* Submit */}
            <button className="btn bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 rounded-2xl shadow-lg transition-transform transform hover:scale-105">
              Add Movie
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AddMovie;

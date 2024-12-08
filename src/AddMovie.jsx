import React, { useState } from 'react';
import Header from './Header';
import Swal from 'sweetalert2';
import Footer from './Footer';

const AddMovie = () => {
const [rating, setRating] = useState(0);

  const handleAddMovie = (e) => {
    e.preventDefault();
    const form = e.target;
    const movie = form.movie.value
    const title = form.title.value
    const genre = form.genre.value
    const minutes =form.minutes.value
    const rating=form.rating.value
    const year = form.year.value
    const summary = form.summary.value

    if (!movie.match(/^https?:\/\/\S+$/)) {
        Swal.fire({
            title: 'Error!',
            text: 'Movie Poster must be a valid URL.',
            icon: 'error',
            confirmButtonText: 'ok'
          })
      return;
    }
    if (title.length < 2) {
      
      Swal.fire({
        title: 'Error!',
        text: 'Movie Title must be at least 2 characters long.',
        icon: 'error',
        confirmButtonText: 'ok'
      })
      return;
    }
    if (!genre) {
        
        Swal.fire({
            title: 'Error!',
            text: 'Please select a genre.',
            icon: 'error',
            confirmButtonText: 'ok'
          })
      return;
    }
    if ( minutes <= 60) {
    
      Swal.fire({
        title: 'Error!',
        text: 'Please select a genre.',
        icon: 'error',
        confirmButtonText: 'ok'
      })
      return;
    }
    if (!year) {
      
      Swal.fire({
        title: 'Error!',
        text: 'Please select a release year.',
        icon: 'error',
        confirmButtonText: 'ok'
      })
      return;
    }
    if (rating === 0) {
     
      Swal.fire({
        title: 'Error!',
        text: 'Please select a rating.',
        icon: 'error',
        confirmButtonText: 'ok'
      })
      return;
    }
    if (summary.length < 10) {
      
      Swal.fire({
        title: 'Error!',
        text: 'Summary must be at least 10 characters long.',
        icon: 'error',
        confirmButtonText: 'ok'
      })
      return;
    }

    
    const movieData={movie:movie,title:title,genre:genre,minutes:minutes,year:year,rating:rating,summary:summary};
    
    fetch("https://assignment-10-server-side-omega.vercel.app/movies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movieData),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result) {
          Swal.fire("Movie added successfully!");
          form.reset(); 
          setRating(0); 
        }
      })
      .catch((error) => {
        toast.error("An error occurred. Please try again.");
        Swal.fire("Error", 'An error occurred. Please try again.' ,"error");
      });
  };

    return (
        <>
            <Header></Header>
            <div className="hero bg-base-200">
        <div className="hero-content flex-col">
          <h1 className="text-5xl font-bold">Add Movies</h1>
          <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
            <form onSubmit={handleAddMovie} className="card-body">
              <div className="flex gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Movie Poster URL:</span>
                  </label>
                  <input
                    type="text"
                    name="movie"
                    placeholder="Enter poster URL"
                    className="input input-bordered"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Movie Title:</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter movie title"
                    className="input input-bordered"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Genre:</span>
                  </label>
                  <select className="input input-bordered w-52" name="genre">
                    <option value="">Select Genre</option>
                    <option value="comedy">Comedy</option>
                    <option value="drama">Drama</option>
                    <option value="horror">Horror</option>
                    <option value="action">Action</option>
                    <option value="romance">Romance</option>
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Duration (in minutes):</span>
                  </label>
                  <input
                    type="number"
                    name="minutes"
                     min="60"
                    placeholder="Enter movie duration"
                    className="input input-bordered"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Release Year:</span>
                  </label>
                  <select className="input input-bordered w-52" name="year">
                    <option value="">Select Year</option>
                    {[2024, 2023, 2022, 2021, 2020].map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-control ">
                  <div>
                  <label className="label">
                    <span className="label-text">Rating:</span>
                  </label>
                  </div>
                  <input type="number" name='rating' required min="1" max="5" placeholder="Enter movie rating (1-5)" className="input input-bordered w-52" />
                 
                </div>
              </div>
              <label className="label">
                <span className="label-text">Movie Summary:</span>
              </label>
              <textarea
                name="summary"
                required
                placeholder="Enter a brief movie summary"
                className="textarea textarea-bordered"
              ></textarea>

              <div className="form-control mt-6">
                <button className="btn btn-primary">Add Movie</button>
              </div>
            </form>
          </div>
        </div>
      </div>
<Footer></Footer>
        </>
    );
};

export default AddMovie;
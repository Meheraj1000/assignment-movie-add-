import React from 'react';
import Header from './Header';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

const AddMovie = () => {
  const handelAddMovie=e=>{
    e.preventDefault();
    const form=e.target;
    const movie=form.movie.value;
    const title=form.title.value;
    const genre=form.genre.value;
    const minutes=form.minutes.value;
    const year=form.year.value;
    const rating=form.rating.value;
    const summary=form.summary.value;
    //console.log(movie,title,genre,minutes,year,rating,summary)
    if (!movie.match(/^https?:\/\/\S+$/)) {
        toast('Movie Poster must be a valid URL');
        return;
      }

    const data={movie:movie,title:title,genre:genre,minutes:minutes,year:year,rating:rating,summary:summary};
    console.log(data)
    fetch('http://localhost:5000/movies',{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    })
    .then(res=>res.json())
    .then(result=>{
        if(result){
            Swal.fire("Movie added successfully!")
        }
    })
  }

    return (
        <>
            <Header></Header>
            <div className="hero bg-base-200 ">
                <div className="hero-content flex-col">
                    <h1 className="text-5xl font-bold">Add Movies</h1>
                    <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
                        <form onSubmit={handelAddMovie} className="card-body">
                            <div className="flex gap-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Movie Poster URL:</span>
                                    </label>
                                    <input type="text" name='movie' placeholder="Enter poster URL" className="input input-bordered" required />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Movie Title:</span>
                                    </label>
                                    <input type="text" name='title' placeholder="Enter movie title" className="input input-bordered" required />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Genre:</span>
                                    </label>
                                    <select className="input input-bordered w-52" name="genre">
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
                                    <input type="number" name='minutes' placeholder="Enter movie duration" className="input input-bordered" />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Release Year:</span>
                                    </label>
                                    <input type="text" name='year' placeholder="Enter release year" className="input input-bordered" />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Rating:</span>
                                    </label>
                                    <input type="number" name='rating' required min="1" max="5" placeholder="Enter movie rating (1-5)" className="input input-bordered w-52" />
                                </div>
                            </div>
                            <label className="label"> <span className="label-text">Movie Summary:</span></label>
                            <textarea  name="summary" required placeholder="Enter a brief movie summary"></textarea>


                            <div className="form-control mt-6">
                                <button className="btn btn-primary">Add Movie</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </>
    );
};

export default AddMovie;
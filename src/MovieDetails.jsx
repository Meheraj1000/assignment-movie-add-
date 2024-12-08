import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from './AuthProvider';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { user } = useAuth()


    useEffect(() => {
        fetch(`https://assignment-10-server-side-omega.vercel.app/movies/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setMovie(data)
                setLoading(false);
            })

            .catch((error) => {
                console.error('Error fetching movie details:', error)
                setLoading(false);
            });
    }, [id]);


    const handleDelete = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://assignment-10-server-side-omega.vercel.app/movies/${id}`, {
                    method: 'DELETE',
                })
                    .then((response) => response.json())
                    .then(() => {
                        Swal.fire('Deleted!', 'The movie has been deleted.', 'success');
                        navigate('/allMovie');
                    })
                    .catch((error) => console.error('Error deleting movie:', error));
            }
        });

    };
    if (loading) {
        return <div>Loading...</div>;
    }

    if (!movie) {
        return <div>Movie not found!</div>;
    }
    const handleAddToFavorites = () => {
        if (!user) {
            Swal.fire('Error', 'You must be logged in to add favorites.', 'error');
            return;
        }
    
        const favoriteMovie = {
            userEmail: user.email,
            movieId: movie._id,
            title: movie.title,
            poster: movie.movie,
            genre: movie.genre,
            duration: movie.duration,
            year: movie.year,
            rating: movie.rating,
        };
    
        fetch('https://assignment-10-server-side-omega.vercel.app/favorites', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(favoriteMovie),
        })
            .then((response) => response.json())
            .then(() => {
                Swal.fire('Success', 'Movie added to favorites!', 'success');
            })
            .catch((error) => {
                console.error('Error adding favorite:', error);
                Swal.fire('Error', 'Could not add movie to favorites.', 'error');
            });
    };
    

    return (
        <div className="p-8 flex justify-around items-center">
            
            <div className=" gap-8">
            <h1 className="text-4xl font-bold text-center mb-8">{movie.title}</h1>

               <div>
               <img
                    src={movie.movie}
                    alt={movie.title}
                    className="w-64 h-52 rounded-lg shadow-lg"
                />
               </div>
                <div className="flex gap-4 mt-4">
                    <button className="btn btn-danger" onClick={handleDelete}>
                        Delete Movie
                    </button>
                   <NavLink to='/allMovie'> <button onClick={handleAddToFavorites} className="btn btn-primary">
                        Add to Favorite
                    </button></NavLink>
                </div>

            </div>
            <div className=" text-start space-y-4 space-x-3 gap-4">
                    <p><strong>Genre:</strong> {movie.genre}</p>
                    <p><strong>Duration:</strong> {movie.duration} minutes</p>
                    <p><strong>Release Year:</strong> {movie.year}</p>
                    <p><strong>Rating:</strong> {movie.rating}/5</p>
                    <p><strong>Summary:</strong> {movie.summary}</p>

                </div>
        </div>
    );
};

export default MovieDetails;
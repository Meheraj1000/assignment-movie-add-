import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();


    useEffect(() => {
        fetch(`http://localhost:5000/movies/${id}`)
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
                fetch(`http://localhost:5000/movies/${id}`, {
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
                    <button className="btn btn-primary">
                        Add to Favorite
                    </button>
                </div>

            </div>
            <div className=" text-start space-y-4 gap-4">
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
import React, { useEffect, useState } from 'react';
import Header from './Header';
import Swal from 'sweetalert2';
import { useAuth } from './AuthProvider';
import Footer from './Footer';

const FavoritesMovie = () => {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetch(`https://assignment-10-server-side-omega.vercel.app/favorites/${user.email}`)
                .then((response) => response.json())
                .then((data) => {
                    setFavorites(data);
                    setLoading(false);
                })
                .catch((error) => {
                    console.error('Error fetching favorites:', error);
                    setLoading(false);
                });
        }
    }, [user]);

    const handleDeleteFavorite = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This will remove the movie from your favorites!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://assignment-10-server-side-omega.vercel.app/favorites/${id}`, { method: 'DELETE' })
                    .then((response) => response.json())
                    .then(() => {
                        Swal.fire('Deleted!', 'The movie has been removed from your favorites.', 'success');
                        setFavorites(favorites.filter((movie) => movie._id !== id));
                    })
                    .catch((error) => console.error('Error deleting favorite:', error));
            }
        });
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!favorites.length) {
        return <div>No favorite movies found!</div>;
    }

    return (
        <>
        <Header></Header>
    
        <h1 className='font-semibold text-3xl p-3'>FAVORITES MOVIES</h1>
        <div className="grid md:grid-cols-3 gap-4 p-8">
            
            {favorites.map((movie) => (
                <div key={movie._id} className="border p-4 rounded-lg shadow-lg">
                    <img src={movie.poster} alt={movie.title} className="w-full h-40 object-cover rounded" />
                    <h3 className="text-lg font-bold mt-2">{movie.title}</h3>
                    <p><strong>Genre:</strong> {movie.genre}</p>
                    <p><strong>Duration:</strong> {movie.duration} minutes</p>
                    <p><strong>Release Year:</strong> {movie.year}</p>
                    <p><strong>Rating:</strong> {movie.rating}/5</p>
                    <button
                        className="btn btn-danger mt-4"
                        onClick={() => handleDeleteFavorite(movie._id)}
                    >
                        Delete Favorite
                    </button>
                </div>
            ))}
        </div>
        <Footer></Footer>
        </>
    );
};

export default FavoritesMovie;
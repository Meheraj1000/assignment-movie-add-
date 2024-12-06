import { Navigate, useNavigate } from "react-router-dom";


const MovieCard = ({ movie }) => {
    const navigate = useNavigate();
    return (
        <div className="card shadow-xl my-4">
            <figure className="px-10 pt-10">
                <img
                    src={movie.movie}
                    alt={movie.title}
                    className="h-36 object-cover w-full"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
                    }}
                />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{movie.title}</h2>
                <div className="text-start flex flex-col justify-center gap-1">
                <p><strong>Genre:</strong> {movie.genre}</p>
                <p><strong>Duration:</strong> {movie.duration} minutes</p>
                <p><strong>Release Year:</strong> {movie.year}  </p>
                
                <p><strong>Rating:  <i className="fa-solid fa-star text-black"></i></strong> {movie.rating}/5 </p>
               
                <div className="card-actions">
                    <button
                        className="btn btn-primary mt-4"
                        onClick={() => navigate(`/movies/${movie._id}`)}>
                        See Details
                    </button>
                </div>
                </div>
                
            </div>
        </div>
    );
};

export default MovieCard;
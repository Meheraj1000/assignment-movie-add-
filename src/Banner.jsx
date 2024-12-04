import { NavLink } from "react-router-dom";

const Banner = () => {
    return (
        <div
        className="hero h-80"
        style={{
          backgroundImage: "url(https://i.ibb.co.com/cgXdcZ6/DALL-E-2024-12-04-18-08-05-A-vibrant-movie-portal-banner-featuring-a-dynamic-carousel-design-Slide-1.webp)",
        }}>
        <div className="hero-overlay bg-opacity-60"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">Welcome to Movie Portal</h1>
            <p className="m-5 font-semibold">Discover, explore, and save your favorite movies all in one place. Your ultimate destination for movie enthusiasts!</p>
            <NavLink to='/allMovie'><button className="btn btn-primary">All Movies</button></NavLink>
          </div>
        </div>
      </div>
    );
};

export default Banner;
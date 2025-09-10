import { NavLink } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const Banner = () => {
  const { user } = useAuth();

  return (
    <div
      className="hero h-96 relative"
      style={{
        backgroundImage:
          "url(https://i.ibb.co.com/cgXdcZ6/DALL-E-2024-12-04-18-08-05-A-vibrant-movie-portal-banner-featuring-a-dynamic-carousel-design-Slide-1.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold drop-shadow-md">
            Welcome to Movie Portal
          </h1>
          <p className="mb-5 font-semibold drop-shadow-sm">
            Discover, explore, and save your favorite movies all in one place.
            Your ultimate destination for movie enthusiasts!
          </p>
          <NavLink to="/allMovie">
            <button className="btn btn-primary">All Movies</button>
          </NavLink>
        </div>
      </div>

      {/* Ads only for non-premium users */}
      {user && user.subscription !== "premium" && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-6 py-2 rounded-lg shadow-lg">
          🔥 Sponsored Ad – Upgrade to Premium for Ad-Free Browsing!
        </div>
      )}
    </div>
  );
};

export default Banner;

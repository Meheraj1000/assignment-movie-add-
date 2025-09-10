import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const FeaturedCarousel = ({ movies }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: Math.min(3, movies.length),
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className="my-8">
      <h2 className="text-2xl font-bold mb-4 dark:text-white">🎬 Featured Movies</h2>
      <Slider {...settings}>
        {movies.map(movie => (
          <div key={movie._id} className="px-2">
            <div className="rounded-3xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
              <img src={movie.movie} alt={movie.title} className="w-full h-64 object-cover"/>
              <div className="p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                <h3 className="font-bold text-lg">{movie.title}</h3>
                <p>⭐ {movie.rating}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default FeaturedCarousel;

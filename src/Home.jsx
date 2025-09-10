import React from 'react';
import Header from './Header';
import Banner from './Banner';
import { Outlet, useLoaderData, Link } from 'react-router-dom';
import MovieCard from './MovieCard';
import Footer from './Footer';

const Home = () => {
    const data = useLoaderData();

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            {/* 🔹 Header */}
            <header>
                <Header />
                <Banner />
            </header>

            {/* 🔹 Main */}
            <main className="flex-1 max-w-7xl mx-auto px-4 py-10">
                {/* Section title */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold relative inline-block pb-3">
                        🎬 Watch Movies
                        <span className="absolute left-0 bottom-0 w-2/3 md:w-full h-1 bg-yellow-400 rounded-full mt-2"></span>
                    </h1>
                    <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                        Discover trending films, add your favorites, and enjoy your personalized watchlist anytime.
                    </p>
                </div>

                {/* Movies Grid */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {data.slice(0, 6).map((movie) => (
                        <div
                            key={movie._id}
                            className="transform hover:scale-105 transition duration-300"
                        >
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>

                {/* Call to action */}
                <div className="text-center mt-10">
                    <Link
                        to="/allMovie"
                        className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition"
                    >
                        Browse All Movies →
                    </Link>
                </div>
            </main>

            {/* 🔹 Footer */}
            <Footer />
        </div>
    );
};

export default Home;

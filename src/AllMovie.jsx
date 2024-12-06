import React from 'react';
import Header from './Header';
import { useLoaderData } from 'react-router-dom';
import MovieCard from './MovieCard';
import Footer from './Footer';

const AllMovie = () => {
    const data=useLoaderData()
    return (
        <>
        <Header></Header>
        <h1 className="text-4xl font-bold text-center m-6">All Movies</h1>

        <div className='grid md:grid-cols-3 gap-4'>
                    {
                        data.map(movie=><MovieCard key={movie._id}  movie={movie}></MovieCard>)
                    }
                </div>
                <Footer></Footer>
        </>
    );
};

export default AllMovie;
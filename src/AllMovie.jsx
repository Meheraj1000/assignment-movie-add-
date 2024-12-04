import React from 'react';
import Header from './Header';
import { useLoaderData } from 'react-router-dom';
import MovieCard from './MovieCard';

const AllMovie = () => {
    const data=useLoaderData()
    return (
        <>
        <Header></Header>

        <div className='grid md:grid-cols-3 gap-4'>
                    {
                        data.map(movie=><MovieCard key={movie._id}  movie={movie}></MovieCard>)
                    }
                </div>
        </>
    );
};

export default AllMovie;
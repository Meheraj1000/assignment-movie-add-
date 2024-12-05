import React from 'react';
import Header from './Header';
import Banner from './Banner';
import { Outlet, useLoaderData } from 'react-router-dom';
import MovieCard from './MovieCard';

const Home = () => {
    const data=useLoaderData()
   // const{_id,movie,title,genre,minutes,year,rating,summary}=data;

    return (
        <div>
            <header>
                <section>
                    <Header></Header>
                </section>

                <section>
                    <Banner></Banner>
                </section>
            </header>
            <main>
                <h1 className='pt-5 text-2xl'>WATCH MOVIES</h1>
                <div className='grid md:grid-cols-3 gap-4'>
                    {
                        data.map(movie=><MovieCard key={movie._id}  movie={movie}></MovieCard>).slice(0,6)
                    }
                </div>
            </main>



        </div>
    );
};

export default Home;
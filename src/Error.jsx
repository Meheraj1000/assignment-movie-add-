import React from 'react';
import { Link } from 'react-router-dom';


const Error = () => {

    return (
        <div className="text-center py-20">
            <h1 className="text-6xl font-bold text-red-600">404</h1>
            <p className="text-2xl mt-4">Page Not Found</p>
            <p className="mt-2">The page you are looking for does not exist.</p>
            <Link to="/" className="btn btn-primary mt-4">
                Go to Home
            </Link>
        </div>
    );
};

export default Error;
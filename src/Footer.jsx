import React from 'react';

const Footer = () => {
    
        const scrollToTop = () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    return (
        <footer className="bg-[#50727B] font-semibold text-white  text-center p-4">
            <h1 className='text-3xl p-4'>
                MOVIE PORTAL
            </h1>
        <p>&copy; {new Date().getFullYear()} MyMovieApp. All Rights Reserved.</p>
        <p>Contact us: support@mymovieapp.com | +123 456 7890</p>
        <div className="mt-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="mx-2">
                Facebook
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="mx-2">
                Twitter
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="mx-2">
                Instagram
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="mx-2">
                LinkedIn
            </a>
        </div>
        <div className="mt-6">
            <form className="flex justify-center items-center gap-2">
                <input
                    type="email"
                    placeholder="Subscribe to our newsletter"
                    className="px-4 py-2 rounded-lg text-gray-800"
                    required
                />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Subscribe
                </button>
            </form>
        </div>
        <div className="mt-6">
            <button
                onClick={scrollToTop}
                className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 text-white"
            >
                Back to Top
            </button>
        </div>
    </footer>
    );
};

export default Footer;
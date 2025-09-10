import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AuthProvider from './AuthProvider.jsx';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from './Home.jsx';
import AllMovie from './AllMovie.jsx';
import AddMovie from './AddMovie.jsx';
import FavoritesMovie from './FavoritesMovie.jsx';
import MovieDetails from './MovieDetails.jsx';
import Login from './Login.jsx';
import Register from './Register.jsx';
import Error from './Error.jsx';
import MovieList from './MovieList.jsx';
import RecommendedMovies from './RecommendedMovies.jsx';
import RecentlyViewed from './RecentlyViewed.jsx';
import WatchlistPage from './WatchlistPage.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import AdminRoute from './AdminRoute.jsx';

// Premium-related imports
import PremiumRoute from './PremiumRoute.jsx';
import UpcomingMovies from './UpcomingMovies.jsx';
import RequestMovie from './RequestMovie.jsx';
import Profile from './Profile.jsx';

const router = createBrowserRouter([
  { 
    path: "/", 
    element: <Home />, 
    loader: async () => fetch("https://assignment-10-server-side-omega.vercel.app/movies").then(res => res.json()), 
    errorElement: <Error /> 
  },
  { 
    path: "/allMovie", 
    element: <AllMovie />, 
    loader: async () => fetch("https://assignment-10-server-side-omega.vercel.app/movies").then(res => res.json()), 
    errorElement: <Error /> 
  },
  { path: "/addMovie", element: <AddMovie />, errorElement: <Error /> },
  { path: "/movies/:id", element: <MovieDetails />, errorElement: <Error /> },
  { path: "/favorites", element: <FavoritesMovie />, errorElement: <Error /> },
  { path: "/movieList", element: <MovieList />, errorElement: <Error /> },
    { path: "/profile", element: <Profile/>, errorElement: <Error /> },
  { path: "/recommended", element: <RecommendedMovies />, errorElement: <Error /> },
  { path: "/recent", element: <RecentlyViewed />, errorElement: <Error /> },
  { path: "/watchmovie", element: <WatchlistPage />, errorElement: <Error /> },
  { path: "/login", element: <Login />, errorElement: <Error /> },
  { path: "/register", element: <Register />, errorElement: <Error /> },

  // 🔒 Admin Protected Route
  { 
    path: "/admin", 
    element: (
      <AdminRoute>
        <AdminDashboard />
      </AdminRoute>
    ), 
    errorElement: <Error /> 
  },

  // 🌟 Premium Protected Routes
  {
    path: "/upcoming",
    element: (
      <PremiumRoute>
        <UpcomingMovies />
      </PremiumRoute>
    ),
    errorElement: <Error />
  },
  {
    path: "/request-movie",
    element: (
      <PremiumRoute>
        <RequestMovie />
      </PremiumRoute>
    ),
    errorElement: <Error />
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider 
        router={router} 
        fallbackElement={<div className="text-center mt-20 text-xl font-bold">Loading...</div>} 
      />
    </AuthProvider>
  </StrictMode>
);

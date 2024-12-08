import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './Home.jsx';
import AllMovie from './AllMovie.jsx';
import AddMovie from './AddMovie.jsx';
import FavoritesMovie from './FavoritesMovie.jsx';
import MovieDetails from './MovieDetails.jsx';
import Login from './Login.jsx';
import AuthProvider from './AuthProvider.jsx';
import Regist from './Regist.jsx';
import Error from './Error.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element:<Home></Home>,
    loader:()=>fetch('https://assignment-10-server-side-omega.vercel.app/movies'),
    errorElement:<Error></Error>
  },
  {
    path: "/allMovie",
    element:<AllMovie></AllMovie>,
    loader:()=>fetch('https://assignment-10-server-side-omega.vercel.app/movies'),
    errorElement:<Error></Error>
  },
  {
    path: "/addMovie",
    element:<AddMovie></AddMovie>,
    errorElement:<Error></Error>
  },
  {
    path: "/movies/:id",
    element:<MovieDetails></MovieDetails>,
    loader:({params})=>fetch(`https://assignment-10-server-side-omega.vercel.app/movies/${params.id}`),
    errorElement:<Error></Error>
  },
  {
    path: "/favorites",
    element:<FavoritesMovie></FavoritesMovie>,
    errorElement:<Error></Error>
  },
  {
    path: "/login",
    element:<Login></Login>,
    errorElement:<Error></Error>
  },
  {
    path: "/regist",
    element:<Regist></Regist>,
    errorElement:<Error></Error>
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider routes={<RouterProvider router={router} />}> </AuthProvider>
  </StrictMode>,
)

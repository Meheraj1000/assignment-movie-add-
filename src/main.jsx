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


const router = createBrowserRouter([
  {
    path: "/",
    element:<Home></Home>,
    loader:()=>fetch('http://localhost:5000/movies')
  },
  {
    path: "/allMovie",
    element:<AllMovie></AllMovie>,
    loader:()=>fetch('http://localhost:5000/movies')
  },
  {
    path: "/addMovie",
    element:<AddMovie></AddMovie>,
  },
  {
    path: "/movies/:id",
    element:<MovieDetails></MovieDetails>,
    loader:({params})=>fetch(`http://localhost:5000/movies/${params.id}`)
  },
  {
    path: "/favoritesMovie",
    element:<FavoritesMovie></FavoritesMovie>,
  },
  {
    path: "/login",
    element:<Login></Login>,
  },
  {
    path: "/regist",
    element:<Regist></Regist>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider routes={<RouterProvider router={router} />}> </AuthProvider>
  </StrictMode>,
)

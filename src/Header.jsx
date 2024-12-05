import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { authContex } from "./AuthProvider";

const Header = () => {
    const {user,handeLogout}=useContext(authContex)
    return (
        <div className="navbar bg-[#35374B]">
            <div className="navbar-start">
                <div className="dropdown ">
                    <div tabIndex={0} role="button" className="btn btn-ghost text-white lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                        <NavLink to='/'><li><a className=" font-semibold">Home</a></li></NavLink>
                        <NavLink to='/allMovie'><li><a className=" font-semibold">All Movies</a></li></NavLink>
                        <NavLink to='/addMovie'><li><a className=" font-semibold">Add Movie</a></li></NavLink>
                        <NavLink to='/favoritesMovie'><li><a className=" font-semibold">Favorites Movie</a></li></NavLink>
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl text-white">MOVIE PORTAL</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <NavLink to='/'><li><a className="text-white font-semibold">Home</a></li></NavLink>
                    <NavLink to='/allMovie'><li><a className="text-white font-semibold">All Movies</a></li></NavLink>
                    <NavLink to='/addMovie'><li><a className="text-white font-semibold">Add Movie</a></li></NavLink>
                    <NavLink to='/favoritesMovie'><li><a className="text-white font-semibold">Favorites Movie</a></li></NavLink>

                </ul>
            </div>
            <div className="navbar-end space-x-3">
            {user?.email ? (
                    <div className="flex justify-center items-center gap-3">
                        <div><img className="w-7 h-7 rounded-full" src={user.photoURL} alt="" /></div>
                        <button onClick={handeLogout} className="btn">LogOut</button>
                    </div>) :
                    (<NavLink to='/login'><button className="btn btn-sm">Login Now</button></NavLink>)}
                
            </div>
        </div>
    );
};

export default Header;
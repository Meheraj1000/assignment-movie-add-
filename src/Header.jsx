// src/components/Header.jsx
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "./AuthProvider";
import { Menu, X, Sun, Moon } from "lucide-react";

const Header = () => {
  const { user, handleLogout } = useAuth();
  const role = localStorage.getItem("role"); // 'admin' বা 'user'
  const [menuOpen, setMenuOpen] = useState(false);

  // Dark mode state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    root.style.transition = "background-color 0.5s, color 0.5s";
  }, [darkMode]);

  // NavLink styling
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-400 font-bold transition-colors duration-300"
      : "text-gray-200 dark:text-gray-300 hover:text-yellow-300 dark:hover:text-yellow-400 transition-colors duration-300 font-medium";

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#1e293b] to-[#0f172a] dark:from-gray-900 dark:to-gray-800 shadow-lg transition-colors duration-500">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-extrabold text-white tracking-wide hover:text-yellow-400 dark:hover:text-yellow-400 transition-colors duration-300"
        >
          🎬 MOVIE PORTAL
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex flex-1 justify-center">
          <ul className="flex space-x-6">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/allMovie" className={navLinkClass}>All Movies</NavLink>
            {user?.subscription === "premium" && (
              <>
                <NavLink to="/upcoming" className={navLinkClass}>Upcoming</NavLink>
                <NavLink to="/request-movie" className={navLinkClass}>Request Movie</NavLink>
              </>
            )}
            {role === "admin" && (
              <>
                <NavLink to="/admin" className={navLinkClass}>Admin Dashboard</NavLink>
                <NavLink to="/addMovie" className={navLinkClass}>Add Movie</NavLink>
              </>
            )}
            <NavLink to="/favorites" className={navLinkClass}>Favorites</NavLink>
            <NavLink to="/movieList" className={navLinkClass}>Movie List</NavLink>
            <NavLink to="/watchmovie" className={navLinkClass}>Watch Movie</NavLink>
          </ul>
        </nav>

        {/* Right Side */}
        <div className="flex items-center space-x-3">
          {/* Dark/Light Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-black dark:text-white transition-colors duration-300 hover:scale-110"
            title="Toggle Dark/Light Mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Ads for non-premium users */}
          {user && user.subscription !== "premium" && (
            <div className="hidden md:block bg-yellow-400 text-black px-3 py-1 rounded transition-transform duration-300 hover:scale-105 font-semibold">
              Ads Banner
            </div>
          )}

          {/* User Avatar / Login */}
          {user ? (
            <div className="dropdown dropdown-end relative">
              <button tabIndex={0} className="btn btn-ghost btn-circle avatar transition-transform duration-300 hover:scale-110">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-yellow-400 shadow-md">
                  <img src={user.photoURL || "https://i.ibb.co/MBtjqXQ/no-avatar.png"} alt="User" />
                </div>
              </button>

              {/* Stylish User Dropdown */}
              <div
                tabIndex={0}
                className="dropdown-content mt-3 w-72 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 text-black dark:text-white flex flex-col gap-3 absolute right-0 transition-all duration-300 z-50 hover:shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={user.photoURL || "https://i.ibb.co/MBtjqXQ/no-avatar.png"}
                    alt="User"
                    className="w-12 h-12 rounded-full border-2 border-yellow-400"
                  />
                  <div className="flex flex-col">
                    <p className="font-bold text-lg truncate">{user.displayName || "User"}</p>
                    <p className="text-xs truncate text-gray-500 dark:text-gray-400">{user.email}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold">
                    Role: <span className="text-yellow-400">{role || "User"}</span>
                  </p>
                  <p className="text-sm font-semibold">
                    Subscription: <span className="text-green-500">{user.subscription || "Free"}</span>
                  </p>
                </div>

                <NavLink to="/profile" className="btn btn-sm w-full bg-blue-500 hover:bg-blue-600 text-white rounded-lg">
                  My Profile
                </NavLink>

                {role === "admin" && (
                  <NavLink to="/admin" className="btn btn-sm w-full bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg">
                    Admin Dashboard
                  </NavLink>
                )}

                <button
                  onClick={handleLogout}
                  className="btn btn-sm w-full bg-red-500 hover:bg-red-600 text-white rounded-lg"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <NavLink to="/login">
              <button className="btn btn-sm bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg font-semibold transition-transform duration-300 hover:scale-105">
                Login
              </button>
            </NavLink>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[#1e293b] dark:bg-gray-900 flex flex-col items-center space-y-4 py-6 shadow-md z-40 transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/allMovie" className={navLinkClass} onClick={() => setMenuOpen(false)}>All Movies</NavLink>

        {user?.subscription === "premium" && (
          <>
            <NavLink to="/upcoming" className={navLinkClass} onClick={() => setMenuOpen(false)}>Upcoming</NavLink>
            <NavLink to="/request-movie" className={navLinkClass} onClick={() => setMenuOpen(false)}>Request Movie</NavLink>
          </>
        )}

        {role === "admin" && (
          <>
            <NavLink to="/admin" className={navLinkClass} onClick={() => setMenuOpen(false)}>Admin Dashboard</NavLink>
            <NavLink to="/addMovie" className={navLinkClass} onClick={() => setMenuOpen(false)}>Add Movie</NavLink>
          </>
        )}

        <NavLink to="/favorites" className={navLinkClass} onClick={() => setMenuOpen(false)}>Favorites</NavLink>
        <NavLink to="/movieList" className={navLinkClass} onClick={() => setMenuOpen(false)}>Movie List</NavLink>
        <NavLink to="/watchmovie" className={navLinkClass} onClick={() => setMenuOpen(false)}>Watch Movie</NavLink>

        {user && user.subscription !== "premium" && (
          <div className="bg-yellow-400 text-black px-3 py-1 rounded transition-transform duration-300 hover:scale-105 font-semibold">
            Ads Banner
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

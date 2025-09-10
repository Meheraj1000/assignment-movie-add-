import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useAuth } from "./AuthProvider";
import { useNavigate } from "react-router-dom";
import { Users, Film, Star, Clock } from "lucide-react";

const AdminDashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [movies, setMovies] = useState([]);
  const [pendingMovies, setPendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Redirect non-admin users
  useEffect(() => {
    if (!authLoading) {
      if (!user || user.role !== "admin") {
        Swal.fire(
          "Access Denied",
          "You must be an admin to access this page.",
          "error"
        );
        navigate("/login");
      }
    }
  }, [user, authLoading, navigate]);

  // Fetch all users and movies
  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, moviesRes] = await Promise.all([
        fetch("https://assignment-10-server-side-omega.vercel.app/users"),
        fetch("https://assignment-10-server-side-omega.vercel.app/movies"),
      ]);

      if (!usersRes.ok || !moviesRes.ok)
        throw new Error("Failed to fetch data");

      const usersData = await usersRes.json();
      const moviesData = await moviesRes.json();

      setUsers(usersData);
      setMovies(moviesData);
      setPendingMovies(moviesData.filter((m) => !m.approved));
      setLoading(false);
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to load data", "error");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") fetchData();
  }, [user]);

  // Approve movie
  const handleApprove = async (movieId) => {
    const result = await Swal.fire({
      title: "Approve this movie?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, approve!",
    });

    if (result.isConfirmed) {
      try {
        await fetch(
          `https://assignment-10-server-side-omega.vercel.app/movies/${movieId}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ approved: true }),
          }
        );
        Swal.fire("Approved!", "Movie has been approved.", "success");
        fetchData();
      } catch (err) {
        Swal.fire("Error", "Failed to approve movie", "error");
      }
    }
  };

  // Reject movie
  const handleReject = async (movieId) => {
    const result = await Swal.fire({
      title: "Reject this movie?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, reject!",
    });

    if (result.isConfirmed) {
      try {
        await fetch(
          `https://assignment-10-server-side-omega.vercel.app/movies/${movieId}`,
          {
            method: "DELETE",
          }
        );
        Swal.fire("Rejected!", "Movie has been rejected.", "success");
        fetchData();
      } catch (err) {
        Swal.fire("Error", "Failed to reject movie", "error");
      }
    }
  };

  if (loading || authLoading)
    return (
      <div className="text-center mt-20 text-xl font-bold animate-pulse">
        Loading Dashboard...
      </div>
    );

  const mostFavorited = movies.reduce(
    (max, movie) =>
      (movie.favorites || 0) > (max.favorites || 0) ? movie : max,
    {}
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-12">
      <h1 className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-indigo-500 to-purple-600 text-transparent bg-clip-text">
        🎬 Admin Dashboard
      </h1>

      {/* Analytics Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-700 p-6 rounded-2xl shadow-lg flex flex-col items-center">
          <Users className="w-8 h-8 text-blue-600 dark:text-blue-300 mb-2" />
          <h2 className="text-lg font-semibold">Total Users</h2>
          <p className="text-3xl font-bold">{users.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900 dark:to-green-700 p-6 rounded-2xl shadow-lg flex flex-col items-center">
          <Film className="w-8 h-8 text-green-600 dark:text-green-300 mb-2" />
          <h2 className="text-lg font-semibold">Total Movies</h2>
          <p className="text-3xl font-bold">{movies.length}</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-700 p-6 rounded-2xl shadow-lg flex flex-col items-center">
          <Clock className="w-8 h-8 text-yellow-600 dark:text-yellow-300 mb-2" />
          <h2 className="text-lg font-semibold">Pending Movies</h2>
          <p className="text-3xl font-bold">{pendingMovies.length}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-700 p-6 rounded-2xl shadow-lg flex flex-col items-center">
          <Star className="w-8 h-8 text-purple-600 dark:text-purple-300 mb-2" />
          <h2 className="text-lg font-semibold">Top Favorited</h2>
          <p className="text-xl font-bold text-center">
            {mostFavorited.title || "N/A"}
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div>
        <h2 className="text-2xl font-bold mb-4">👥 All Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full border rounded-xl overflow-hidden">
            <thead className="bg-gray-200 dark:bg-gray-700">
              <tr>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Subscription</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr
                  key={u._id}
                  className={`text-center ${
                    i % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800"
                      : "bg-white dark:bg-gray-900"
                  }`}
                >
                  <td className="p-2 border">{u.name}</td>
                  <td className="p-2 border">{u.email}</td>
                  <td className="p-2 border">{u.subscription || "Free"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Movies */}
      {pendingMovies.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">⏳ Pending Movies</h2>
          <div className="overflow-x-auto">
            <table className="w-full border rounded-xl overflow-hidden">
              <thead className="bg-gray-200 dark:bg-gray-700">
                <tr>
                  <th className="p-2 border">Title</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingMovies.map((m, i) => (
                  <tr
                    key={m._id}
                    className={`text-center ${
                      i % 2 === 0
                        ? "bg-gray-50 dark:bg-gray-800"
                        : "bg-white dark:bg-gray-900"
                    }`}
                  >
                    <td className="p-2 border">{m.title}</td>
                    <td className="p-2 border flex justify-center gap-2">
                      <button
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg"
                        onClick={() => handleApprove(m._id)}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg"
                        onClick={() => handleReject(m._id)}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Top 5 Movies by Ratings */}
      <div>
        <h2 className="text-2xl font-bold mb-4">⭐ Top 5 Movies by Ratings</h2>
        <div className="overflow-x-auto">
          <table className="w-full border rounded-xl overflow-hidden">
            <thead className="bg-gray-200 dark:bg-gray-700">
              <tr>
                <th className="p-2 border">Title</th>
                <th className="p-2 border">Rating</th>
                <th className="p-2 border">Favorites</th>
              </tr>
            </thead>
            <tbody>
              {movies
                .filter((m) => m.rating !== undefined)
                .sort((a, b) => b.rating - a.rating)
                .slice(0, 5)
                .map((m, i) => (
                  <tr
                    key={m._id}
                    className={`text-center ${
                      i % 2 === 0
                        ? "bg-gray-50 dark:bg-gray-800"
                        : "bg-white dark:bg-gray-900"
                    }`}
                  >
                    <td className="p-2 border">{m.title}</td>
                    <td className="p-2 border">⭐ {m.rating}</td>
                    <td className="p-2 border">{m.favorites || 0}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

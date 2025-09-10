// src/pages/Profile.jsx
import React, { useState } from "react";
import Swal from "sweetalert2";
import { useAuth } from "./AuthProvider";

const Profile = () => {
  const { user, setUser } = useAuth(); // setUser প্রয়োজন হলে আপডেটের জন্য
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleUpdate = (e) => {
    e.preventDefault();
    // সাধারণভাবে frontend-এ আপডেট, backend থাকলে API কল লাগবে
    const updatedUser = { ...user, displayName, email };
    setUser(updatedUser);
    Swal.fire("Success", "Profile updated successfully!", "success");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-gray-100">My Profile</h1>

        <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
          <img
            src={user?.photoURL || "https://i.ibb.co/MBtjqXQ/no-avatar.png"}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-yellow-400 shadow-md"
          />
          <div className="flex-1">
            <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">Role: <span className="text-yellow-400">{user?.role || "User"}</span></p>
            <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">Subscription: <span className="text-green-500">{user?.subscription || "Free"}</span></p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleUpdate}>
          <div className="flex flex-col">
            <label className="text-gray-700 dark:text-gray-200 font-semibold mb-1">Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="input input-bordered w-full rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-700 dark:text-gray-200 font-semibold mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-full rounded-xl mt-4">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;

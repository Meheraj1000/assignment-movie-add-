// src/RequestMovie.jsx
import React, { useState } from "react";
import { useAuth } from "./AuthProvider";

const RequestMovie = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requestData = {
      userEmail: user.email,
      title,
      reason,
    };

    const res = await fetch("http://localhost:5000/requestMovie", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestData),
    });

    if (res.ok) {
      alert("✅ Movie request submitted successfully!");
      setTitle("");
      setReason("");
    } else {
      alert("❌ Failed to submit request.");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">🎬 Request a Movie</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 text-white p-6 rounded-lg shadow-lg flex flex-col gap-4"
      >
        <input
          type="text"
          placeholder="Movie Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="p-2 rounded text-black"
        />
        <textarea
          placeholder="Why do you want this movie?"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
          className="p-2 rounded text-black"
        ></textarea>
        <button
          type="submit"
          className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default RequestMovie;

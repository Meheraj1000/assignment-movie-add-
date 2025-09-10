// RequestMovie.jsx
import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

const RequestMovie = () => {
  const [title, setTitle] = useState("");
  const [reason, setReason] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requestData = { title, reason };

    const res = await fetch("https://assignment-10-server-side-omega.vercel.app/request-movie", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestData),
    });

    if (res.ok) {
      setSuccess("✅ Movie request submitted successfully!");
      setTitle("");
      setReason("");
    } else {
      setSuccess("❌ Failed to submit request.");
    }
  };

  return (
    <>
      <Header />
      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-6">🎥 Request a Movie</h1>
        {success && <p className="text-center text-green-600 mb-4">{success}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Movie Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
            required
          />
          <textarea
            placeholder="Why do you want this movie?"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Submit Request
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default RequestMovie;

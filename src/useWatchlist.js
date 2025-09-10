import { useState, useEffect } from "react";

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(() => {
    return JSON.parse(localStorage.getItem("watchlist") || "[]");
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (movie) => {
    if (!watchlist.find((m) => m._id === movie._id)) {
      setWatchlist([movie, ...watchlist]);
    }
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter((m) => m._id !== id));
  };

  const isInWatchlist = (id) => watchlist.some((m) => m._id === id);

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };
}

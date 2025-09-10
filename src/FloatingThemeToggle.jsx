import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

const FloatingThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Apply dark/light mode globally
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    root.style.transition = "background-color 0.5s, color 0.5s"; // smooth transition
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="fixed bottom-5 right-5 p-3 rounded-full bg-gray-200 dark:bg-gray-700 text-black dark:text-white shadow-lg hover:scale-110 transition-transform duration-300 z-50"
      title="Toggle Dark/Light Mode"
    >
      {darkMode ? <Sun size={24} /> : <Moon size={24} />}
    </button>
  );
};

export default FloatingThemeToggle;

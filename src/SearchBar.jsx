import React, { useEffect, useRef, useState } from "react";

/**
 * Props:
 * - data: array of movie objects
 * - onSearchChange(searchText) => called when search text changes (debounced)
 * - placeholder: optional placeholder text
 * - maxSuggestions: max suggestions to show (default 6)
 */
const SearchBar = ({ data = [], onSearchChange, placeholder = "Search by title or genre...", maxSuggestions = 6 }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const debounceRef = useRef(null);

  // Build a quick list of suggestion strings from data (titles + genres)
  const buildSuggestionPool = () => {
    const pool = new Set();
    data.forEach((m) => {
      if (m.title) pool.add(m.title);
      if (m.genre) pool.add(m.genre);
    });
    return Array.from(pool);
  };

  const suggestionPool = buildSuggestionPool();

  // Debounced search change emitter
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onSearchChange && onSearchChange(query.trim());
    }, 250); // 250ms debounce
    return () => clearTimeout(debounceRef.current);
  }, [query, onSearchChange]);

  // Update suggestions when query changes
  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      setOpen(false);
      return;
    }
    const q = query.toLowerCase();
    const matched = suggestionPool
      .filter((s) => s.toLowerCase().includes(q))
      .slice(0, maxSuggestions);
    setSuggestions(matched);
    setOpen(matched.length > 0);
    setActiveIndex(-1);
  }, [query, suggestionPool, maxSuggestions]);

  // click outside to close suggestions
  useEffect(() => {
    const onDocClick = (e) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // keyboard navigation
  const onKeyDown = (e) => {
    if (!open) {
      if (e.key === "ArrowDown" && suggestions.length > 0) {
        setOpen(true);
        setActiveIndex(0);
        e.preventDefault();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      setActiveIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      setActiveIndex((prev) => Math.max(prev - 1, 0));
      e.preventDefault();
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && activeIndex < suggestions.length) {
        const sel = suggestions[activeIndex];
        setQuery(sel);
        setOpen(false);
        onSearchChange && onSearchChange(sel);
      }
      e.preventDefault();
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  };

  const onSuggestionClick = (s) => {
    setQuery(s);
    setOpen(false);
    onSearchChange && onSearchChange(s);
    inputRef.current && inputRef.current.focus();
  };

  const clear = () => {
    setQuery("");
    setSuggestions([]);
    setOpen(false);
    onSearchChange && onSearchChange("");
    inputRef.current && inputRef.current.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
      <div className="flex items-center bg-white rounded-full shadow-sm border px-3 py-2">
        <svg className="w-5 h-5 text-gray-400 mr-2" viewBox="0 0 24 24" fill="none">
          <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>

        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setOpen(suggestions.length > 0)}
          type="text"
          aria-label="Search movies"
          placeholder={placeholder}
          className="flex-1 outline-none bg-transparent text-sm md:text-base"
        />

        {query ? (
          <button onClick={clear} aria-label="Clear search" className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        ) : (
          <button onClick={() => inputRef.current && inputRef.current.focus()} aria-label="Focus search" className="text-gray-300 hover:text-gray-600">
            ⌕
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {open && suggestions.length > 0 && (
        <ul role="listbox" aria-label="Search suggestions" className="absolute z-50 left-0 right-0 mt-2 bg-white border rounded-xl shadow-lg overflow-hidden">
          {suggestions.map((s, i) => (
            <li
              key={s + i}
              role="option"
              aria-selected={i === activeIndex}
              onMouseDown={(ev) => ev.preventDefault()} // prevent blur before click
              onClick={() => onSuggestionClick(s)}
              className={`px-4 py-2 cursor-pointer text-sm hover:bg-indigo-50 ${i === activeIndex ? "bg-indigo-100" : ""}`}
            >
              <span className="font-medium">{s}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;

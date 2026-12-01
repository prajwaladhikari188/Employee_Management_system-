
import React from "react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search employees...",
  className = "",
}) {
  return (
    <div className={`search-bar ${className}`}>
      <span className="search-icon" aria-hidden="true">
        &#128269;
      </span>

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
        aria-label="Search records"
      />

      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          &times;
        </button>
      )}
    </div>
  );
}

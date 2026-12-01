
import React from "react";
import "./common.css";

export default function Loader({
  message = "Loading...",
  size = "medium",
  fullScreen = false,
}) {
  return (
    <div
      className={`loader-wrapper ${fullScreen ? "loader-fullscreen" : ""}`}
      role="status"
      aria-live="polite"
    >
      <div className={`loader-spinner loader-${size}`} />

      {message && (
        <p className="loader-message">{message}</p>
      )}

      <span className="sr-only">Loading, please wait</span>
    </div>
  );
}

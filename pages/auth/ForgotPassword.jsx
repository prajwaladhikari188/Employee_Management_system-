import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);
      setMessage(
        `If an account exists for ${email.trim()}, a password reset link has been sent.`
      );
      setEmail("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="forgot-page">
      <div className="forgot-card">
        <div className="forgot-icon">?</div>

        <div className="forgot-heading">
          <h1>Forgot Password?</h1>
          <p>
            No worries! Enter your registered email address and we will help you
            reset your password.
          </p>
        </div>

        {message && (
          <div className="forgot-success" role="status">
            {message}
          </div>
        )}

        {error && (
          <div className="forgot-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="forgot-form-group">
            <label htmlFor="reset-email">Email Address</label>

            <input
              type="email"
              id="reset-email"
              name="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              autoComplete="email"
              required
            />
          </div>

          <button
            type="submit"
            className="forgot-submit-btn"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="forgot-back">
          <Link to="/login">← Back to Login</Link>
        </div>

        <div className="forgot-footer">Employee Management System</div>
      </div>
    </main>
  );
}

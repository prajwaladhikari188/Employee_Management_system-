import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="app-footer">
      <p>
        © {new Date().getFullYear()} EmployeePro. All rights reserved.
      </p>

      <div className="footer-links">
        <Link to="/settings">Settings</Link>
        <Link to="/reports">Reports</Link>
        <span>Version 1.0.0</span>
      </div>
    </footer>
  );
}

import React, { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  UserCircle,
  LogOut,
  LogIn,
  Settings,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEmployees } from "../context/EmployeeContext";
import "./Navbar.css";

export default function Navbar({ onMenuClick }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { searchTerm, setSearchTerm } = useEmployees();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      navigate("/employees");
    }
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="menu-toggle"
          onClick={onMenuClick}
          aria-label="Open sidebar"
        >
          <Menu size={23} />
        </button>

        <div className="navbar-heading">
          <h2>Employee Management</h2>
          <p>Manage your workforce efficiently</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search employees..."
            aria-label="Search employees"
            value={searchTerm}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
          />
        </div>

        <button
          type="button"
          className="navbar-icon"
          aria-label="Notifications"
          onClick={() => navigate("/leave-management")}
          title="Pending leave requests"
        >
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="navbar-user-wrapper" ref={dropdownRef}>
          <button
            type="button"
            className="navbar-user"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
          >
            <UserCircle size={32} />
            <div className="navbar-user-info">
              <strong>{user?.name || "Admin"}</strong>
              <small>{user?.role || "Administrator"}</small>
            </div>
            <ChevronDown size={16} />
          </button>

          {menuOpen && (
            <div className="navbar-dropdown" role="menu">
              <Link
                to="/settings"
                className="dropdown-item"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
              >
                <Settings size={16} />
                <span>Settings</span>
              </Link>
              {isAuthenticated ? (
                <button
                  type="button"
                  className="dropdown-item dropdown-danger"
                  role="menuitem"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="dropdown-item"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  <LogIn size={16} />
                  <span>Sign In</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

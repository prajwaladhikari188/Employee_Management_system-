import { useState, useRef, useEffect } from "react";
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
  Building2,
  ClipboardList,
  CalendarDays,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEmployees } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";
import "./Navbar.css";

const notifications = [
  {
    id: 1,
    title: "Leave request pending approval",
    detail: "Aarav Sharma requested Annual Leave",
    to: "/leave-management",
    icon: ClipboardList,
  },
  {
    id: 2,
    title: "Monthly payroll cycle",
    detail: "Review salary sheet before payout date",
    to: "/payroll",
    icon: CalendarDays,
  },
];

export default function Navbar({ onMenuClick }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { searchTerm, setSearchTerm } = useEmployees();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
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
    showToast("Signed out successfully.", "info");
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
          <Menu size={22} />
        </button>

        <Link to="/dashboard" className="navbar-mobile-brand">
          <span className="navbar-brand-badge">
            <Building2 size={16} />
          </span>
          <span>EmployeePro</span>
        </Link>

        <div className="navbar-heading">
          <h2>Employee Management</h2>
          <p>Enterprise Workforce &amp; HR Operations</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search employees, roles, IDs..."
            aria-label="Search employees"
            value={searchTerm}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
          />
        </div>

        <div className="navbar-notif-wrapper" ref={notifRef}>
          <button
            type="button"
            className="navbar-icon"
            aria-label="Notifications"
            aria-expanded={notifOpen}
            onClick={() => setNotifOpen((prev) => !prev)}
            title="Notifications"
          >
            <Bell size={19} />
            <span className="notification-dot" />
          </button>

          {notifOpen && (
            <div className="navbar-notif-dropdown" role="menu">
              <div className="notif-header">
                <strong>Notifications</strong>
                <span>{notifications.length} new</span>
              </div>
              {notifications.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className="notif-item"
                    onClick={() => setNotifOpen(false)}
                  >
                    <span className="notif-item-icon">
                      <Icon size={15} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="navbar-user-wrapper" ref={dropdownRef}>
          <button
            type="button"
            className="navbar-user"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
          >
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name || "User profile"}
                className="navbar-user-avatar"
              />
            ) : (
              <UserCircle size={30} />
            )}
            <div className="navbar-user-info">
              <strong>{user?.name || "System Admin"}</strong>
              <small>{user?.role || "Administrator"}</small>
            </div>
            <ChevronDown size={15} />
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
                <span>Profile &amp; Settings</span>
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

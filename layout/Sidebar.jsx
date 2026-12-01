import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarDays,
  ClipboardList,
  Wallet,
  Briefcase,
  TrendingUp,
  BarChart3,
  Settings,
  LogOut,
  LogIn,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "./Sidebar.css";

const menuSections = [
  {
    title: "CORE",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "Employees", path: "/employees", icon: Users },
      { name: "Departments", path: "/departments", icon: Building2 },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      { name: "Attendance", path: "/attendance", icon: CalendarDays },
      { name: "Leave Management", path: "/leave-management", icon: ClipboardList },
      { name: "Payroll", path: "/payroll", icon: Wallet },
    ],
  },
  {
    title: "TALENT & INSIGHTS",
    items: [
      { name: "Recruitment", path: "/recruitment", icon: Briefcase },
      { name: "Performance", path: "/performance", icon: TrendingUp },
      { name: "Reports & Analytics", path: "/reports", icon: BarChart3 },
    ],
  },
  {
    title: "SYSTEM",
    items: [{ name: "Settings", path: "/settings", icon: Settings }],
  },
];

export default function Sidebar({
  isOpen,
  isCollapsed,
  onToggleCollapse,
  onClose,
}) {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const displayName = user?.name || "System Admin";
  const displayRole = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : "Administrator";
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "AD";

  const handleAuthAction = () => {
    onClose?.();
    if (isAuthenticated) {
      logout();
      showToast("Signed out successfully.", "info");
    }
    navigate("/login");
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isOpen ? "sidebar-open" : ""} ${
          isCollapsed ? "sidebar-collapsed" : ""
        }`}
        aria-label="Primary Sidebar"
      >
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <Building2 size={21} />
          </div>
          {!isCollapsed && (
            <div className="sidebar-brand-text">
              <h2>
                EMPLOYEE<span>PRO</span>
              </h2>
              <small>Enterprise HR Suite</small>
            </div>
          )}

          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>

          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {menuSections.map((section) => (
            <div className="sidebar-group" key={section.title}>
              {!isCollapsed && (
                <div className="sidebar-section-title">{section.title}</div>
              )}

              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/employees"}
                    onClick={onClose}
                    title={isCollapsed ? item.name : undefined}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={18} className="sidebar-link-icon" />
                    {!isCollapsed && <span>{item.name}</span>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={displayName}
                className="profile-avatar-img"
              />
            ) : (
              <div className="profile-avatar">{initials}</div>
            )}
            {!isCollapsed && (
              <div className="sidebar-profile-meta">
                <strong>{displayName}</strong>
                <small>{displayRole}</small>
              </div>
            )}
          </div>

          <button
            type="button"
            className="sidebar-logout-btn"
            onClick={handleAuthAction}
            title={isAuthenticated ? "Logout" : "Sign In"}
          >
            {isAuthenticated ? <LogOut size={17} /> : <LogIn size={17} />}
            {!isCollapsed && (
              <span>{isAuthenticated ? "Logout" : "Sign In"}</span>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

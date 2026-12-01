import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarDays,
  ClipboardList,
  Wallet,
  BarChart3,
  Settings,
  X,
  Building2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Employees", path: "/employees", icon: Users },
  { name: "Add Employee", path: "/employees/add", icon: UserPlus },
  { name: "Departments", path: "/departments", icon: Building2 },
  { name: "Attendance", path: "/attendance", icon: CalendarDays },
  { name: "Leave Management", path: "/leave-management", icon: ClipboardList },
  { name: "Payroll", path: "/payroll", icon: Wallet },
  { name: "Reports", path: "/reports", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useAuth();
  const displayName = user?.name || "Admin User";
  const displayRole = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Administrator";
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "AD";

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
        className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
        aria-label="Primary Sidebar"
      >
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <Building2 size={24} />
          </div>
          <div>
            <h2>EMPLOYEE<span>PRO</span></h2>
            <small>Management System</small>
          </div>

          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-section-title">MAIN MENU</div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/employees"}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <div className="profile-avatar">{initials}</div>
            <div>
              <strong>{displayName}</strong>
              <small>{displayRole}</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

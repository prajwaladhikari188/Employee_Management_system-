import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const ROUTE_LABELS = {
  dashboard: "Dashboard",
  employees: "Employees",
  add: "Add / Edit Employee",
  "add-employee": "Add Employee",
  departments: "Departments",
  attendance: "Attendance",
  "leave-management": "Leave Management",
  payroll: "Payroll",
  recruitment: "Recruitment",
  performance: "Performance",
  reports: "Reports & Analytics",
  settings: "Settings",
};

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav className="breadcrumb-nav" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link to="/dashboard" className="breadcrumb-link">
            <Home size={14} />
            <span>Home</span>
          </Link>
        </li>

        {segments.map((segment, index) => {
          const to = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;
          const label =
            ROUTE_LABELS[segment] ||
            (segments[index - 1] === "employees" && segment !== "add"
              ? "Employee Profile"
              : segment.replace(/-/g, " "));

          return (
            <li className="breadcrumb-item" key={to}>
              <ChevronRight size={14} className="breadcrumb-sep" aria-hidden="true" />
              {isLast ? (
                <span className="breadcrumb-current" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link to={to} className="breadcrumb-link">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

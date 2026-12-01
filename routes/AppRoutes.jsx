import React from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

// Layout
import MainLayout from "../layout/MainLayout";

// Pages
import Dashboard from "../pages/auth/Dashboard";
import Employees from "../pages/auth/Employees";
import EmployeeDetails from "../pages/auth/EmployeeDetails";
import AddEmployee from "../pages/AddEmployee";
import Departments from "../pages/Departments";
import Attendance from "../pages/Attendance";
import LeaveManagement from "../pages/LeaveManagement";
import Payroll from "../pages/Payroll";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";
import NotFound from "../pages/NotFound";

// Main Application Routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "employees",
        element: <Employees />,
      },
      {
        path: "employees/add",
        element: <AddEmployee />,
      },
      {
        path: "add-employee",
        element: <AddEmployee />,
      },
      {
        path: "employees/:id",
        element: <EmployeeDetails />,
      },
      {
        path: "departments",
        element: <Departments />,
      },
      {
        path: "attendance",
        element: <Attendance />,
      },
      {
        path: "leave-management",
        element: <LeaveManagement />,
      },
      {
        path: "leaves",
        element: <Navigate to="/leave-management" replace />,
      },
      {
        path: "payroll",
        element: <Payroll />,
      },
      {
        path: "reports",
        element: <Reports />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },

  // Authentication Routes
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },

  // 404 Not Found Route
  {
    path: "*",
    element: <NotFound />,
  },
]);

// Application Router Component
export default function AppRoutes() {
  return <RouterProvider router={router} />;
}

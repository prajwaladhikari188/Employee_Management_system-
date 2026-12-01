import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

// Layout & Route Guards
import MainLayout from "../layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import PublicOnlyRoute from "./PublicOnlyRoute";

// Pages
import Dashboard from "../pages/auth/Dashboard";
import Employees from "../pages/auth/Employees";
import EmployeeDetails from "../pages/auth/EmployeeDetails";
import AddEmployee from "../pages/AddEmployee";
import Departments from "../pages/Departments";
import Attendance from "../pages/Attendance";
import LeaveManagement from "../pages/LeaveManagement";
import Payroll from "../pages/Payroll";
import Recruitment from "../pages/Recruitment";
import Performance from "../pages/Performance";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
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
        path: "recruitment",
        element: <Recruitment />,
      },
      {
        path: "performance",
        element: <Performance />,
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

  // Public Authentication Routes
  {
    path: "/login",
    element: (
      <PublicOnlyRoute>
        <Login />
      </PublicOnlyRoute>
    ),
  },
  {
    path: "/signup",
    element: (
      <PublicOnlyRoute>
        <Signup />
      </PublicOnlyRoute>
    ),
  },
  {
    path: "/forgot-password",
    element: (
      <PublicOnlyRoute>
        <ForgotPassword />
      </PublicOnlyRoute>
    ),
  },

  // 404 Not Found Route
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}


// ============================================
// EMPLOYEE MANAGEMENT SYSTEM
// File: src/utils/constants.js
// Description: Application-wide constants
// ============================================

// Application Information
export const APP_NAME = "Employee Management System";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION =
  "A professional employee management dashboard.";

// Application Configuration
export const APP_CONFIG = {
  DEFAULT_LANGUAGE: "en",
  DEFAULT_THEME: "light",
  DATE_FORMAT: "DD/MM/YYYY",
  CURRENCY: "NPR",
  TIME_ZONE: "Asia/Kathmandu",
};

// Employee Status
export const EMPLOYEE_STATUS = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  ON_LEAVE: "On Leave",
  TERMINATED: "Terminated",
};

// Employee Departments
export const DEPARTMENTS = [
  "Human Resources",
  "Information Technology",
  "Finance",
  "Marketing",
  "Sales",
  "Operations",
  "Customer Support",
  "Administration",
];

// Employee Roles
export const EMPLOYEE_ROLES = [
  "Admin",
  "Manager",
  "HR",
  "Team Lead",
  "Employee",
];

// Employment Types
export const EMPLOYMENT_TYPES = [
  "Full-Time",
  "Part-Time",
  "Contract",
  "Internship",
  "Temporary",
];

// Gender Options
export const GENDER_OPTIONS = [
  "Male",
  "Female",
  "Other",
  "Prefer not to say",
];

// Navigation Menu
export const NAVIGATION_LINKS = [
  {
    id: 1,
    name: "Dashboard",
    path: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    id: 2,
    name: "Employees",
    path: "/employees",
    icon: "Users",
  },
  {
    id: 3,
    name: "Departments",
    path: "/departments",
    icon: "Building2",
  },
  {
    id: 4,
    name: "Attendance",
    path: "/attendance",
    icon: "CalendarCheck",
  },
  {
    id: 5,
    name: "Leave Management",
    path: "/leaves",
    icon: "CalendarDays",
  },
  {
    id: 6,
    name: "Payroll",
    path: "/payroll",
    icon: "Wallet",
  },
  {
    id: 7,
    name: "Reports",
    path: "/reports",
    icon: "ChartNoAxesCombined",
  },
  {
    id: 8,
    name: "Settings",
    path: "/settings",
    icon: "Settings",
  },
];

// Pagination Configuration
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
};

// Validation Rules
export const VALIDATION = {
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 50,
  MIN_PASSWORD_LENGTH: 8,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5 MB
  ALLOWED_IMAGE_TYPES: [
    "image/jpeg",
    "image/png",
    "image/webp",
  ],
};

// Toast Notification Duration
export const TOAST_DURATION = {
  SUCCESS: 3000,
  ERROR: 4000,
  WARNING: 3500,
  INFO: 3000,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "employee_auth_token",
  USER: "employee_user",
  THEME: "employee_theme",
};

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env?.VITE_API_URL || "http://localhost:5000/api",
  TIMEOUT: 15000,
};

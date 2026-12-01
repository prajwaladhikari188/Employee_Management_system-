
// ============================================
// EMPLOYEE MANAGEMENT SYSTEM
// File: src/utils/helpers.js
// Description: Reusable helper functions
// ============================================

// Format Employee Full Name
export const formatFullName = (firstName, lastName) => {
  return [firstName, lastName]
    .filter(Boolean)
    .map((name) => name.trim())
    .join(" ");
};

// Format Date
export const formatDate = (date, locale = "en-GB") => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid Date";
  }

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

// Format Currency (Nepalese Rupees)
export const formatCurrency = (amount, currency = "NPR") => {
  const value = Number(amount);

  if (!Number.isFinite(value)) return "NPR 0.00";

  return new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

// Calculate Employee Age
export const calculateAge = (dateOfBirth) => {
  if (!dateOfBirth) return null;

  const birthDate = new Date(dateOfBirth);
  const today = new Date();

  if (Number.isNaN(birthDate.getTime()) || birthDate > today) {
    return null;
  }

  let age = today.getFullYear() - birthDate.getFullYear();

  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassed) age--;

  return age;
};

// Generate Employee Initials
export const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
};

// Generate Random Employee ID
export const generateEmployeeId = (prefix = "EMP") => {
  const uniquePart = `${Date.now()}${Math.floor(
    Math.random() * 1000
  )}`;

  return `${prefix}-${uniquePart}`;
};

// Search Employees
export const searchEmployees = (employees = [], query = "") => {
  if (!Array.isArray(employees)) return [];

  const searchTerm = query.trim().toLowerCase();

  if (!searchTerm) return employees;

  return employees.filter((employee) => {
    const searchableFields = [
      employee.firstName,
      employee.lastName,
      employee.email,
      employee.employeeId,
      employee.department,
      employee.position,
    ];

    return searchableFields.some((field) =>
      String(field || "")
        .toLowerCase()
        .includes(searchTerm)
    );
  });
};

// Filter Employees by Department
export const filterByDepartment = (
  employees = [],
  department = "All"
) => {
  if (!Array.isArray(employees)) return [];

  if (department === "All") return employees;

  return employees.filter(
    (employee) => employee.department === department
  );
};

// Filter Employees by Status
export const filterByStatus = (
  employees = [],
  status = "All"
) => {
  if (!Array.isArray(employees)) return [];

  if (status === "All") return employees;

  return employees.filter(
    (employee) => employee.status === status
  );
};

// Sort Employees
export const sortEmployees = (
  employees = [],
  field = "firstName",
  direction = "asc"
) => {
  if (!Array.isArray(employees)) return [];

  const multiplier = direction === "desc" ? -1 : 1;

  return [...employees].sort((a, b) => {
    const valueA = String(a[field] ?? "").toLowerCase();
    const valueB = String(b[field] ?? "").toLowerCase();

    return valueA.localeCompare(valueB) * multiplier;
  });
};

// Calculate Employee Experience
export const calculateExperience = (joiningDate) => {
  if (!joiningDate) return "N/A";

  const startDate = new Date(joiningDate);
  const today = new Date();

  if (
    Number.isNaN(startDate.getTime()) ||
    startDate > today
  ) {
    return "N/A";
  }

  let years = today.getFullYear() - startDate.getFullYear();
  let months = today.getMonth() - startDate.getMonth();

  if (today.getDate() < startDate.getDate()) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return `${years} years, ${months} months`;
};

// Validate Email Address
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(String(email || "").trim());
};

// Validate Phone Number
export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[0-9\s()-]{7,20}$/;

  return phoneRegex.test(String(phone || "").trim());
};

// Validate Password
export const isValidPassword = (password) => {
  return (
    typeof password === "string" &&
    password.length >= 8
  );
};

// Get Employee Status Color
export const getStatusColor = (status) => {
  const colors = {
    Active: "success",
    Inactive: "secondary",
    "On Leave": "warning",
    Terminated: "danger",
  };

  return colors[status] || "default";
};

// Calculate Percentage
export const calculatePercentage = (value, total) => {
  if (!Number.isFinite(value) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }

  return Number(((value / total) * 100).toFixed(2));
};

// Pagination Helper
export const paginateData = (
  data = [],
  page = 1,
  limit = 10
) => {
  if (!Array.isArray(data)) return [];

  const safePage = Math.max(1, Math.floor(Number(page) || 1));
  const safeLimit = Math.max(1, Math.floor(Number(limit) || 10));

  const startIndex = (safePage - 1) * safeLimit;

  return data.slice(startIndex, startIndex + safeLimit);
};

// Capitalize First Letter
export const capitalize = (text = "") => {
  if (typeof text !== "string" || !text.trim()) return "";

  return text.trim().charAt(0).toUpperCase() +
    text.trim().slice(1).toLowerCase();
};

// Debounce Function (Useful for Search Input)
export const debounce = (callback, delay = 300) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
};

// Format File Size
export const formatFileSize = (bytes) => {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 Bytes";

  if (bytes === 0) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );

  return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
};

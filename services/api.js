
import axios from "axios";

// API Base URL
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create Axios Instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong. Please try again.";

    // Handle unauthorized requests
    if (error.response?.status === 401) {
      localStorage.removeItem("accessToken");
    }

    return Promise.reject({
      message,
      status: error.response?.status || 500,
      data: error.response?.data || null,
    });
  }
);

// Authentication API
export const authAPI = {
  login: (credentials) =>
    api.post("/auth/login", credentials),

  register: (userData) =>
    api.post("/auth/register", userData),

  logout: () =>
    api.post("/auth/logout"),

  getProfile: () =>
    api.get("/auth/profile"),
};

// Employee API
export const employeeAPI = {
  getAll: (params = {}) =>
    api.get("/employees", { params }),

  getById: (id) =>
    api.get(`/employees/${id}`),

  create: (employeeData) =>
    api.post("/employees", employeeData),

  update: (id, employeeData) =>
    api.put(`/employees/${id}`, employeeData),

  delete: (id) =>
    api.delete(`/employees/${id}`),
};

// Department API
export const departmentAPI = {
  getAll: () =>
    api.get("/departments"),

  getById: (id) =>
    api.get(`/departments/${id}`),

  create: (departmentData) =>
    api.post("/departments", departmentData),

  update: (id, departmentData) =>
    api.put(`/departments/${id}`, departmentData),

  delete: (id) =>
    api.delete(`/departments/${id}`),
};

// Attendance API
export const attendanceAPI = {
  getAll: (params = {}) =>
    api.get("/attendance", { params }),

  checkIn: (data) =>
    api.post("/attendance/check-in", data),

  checkOut: (data) =>
    api.post("/attendance/check-out", data),
};

// Leave Management API
export const leaveAPI = {
  getAll: (params = {}) =>
    api.get("/leaves", { params }),

  apply: (leaveData) =>
    api.post("/leaves", leaveData),

  approve: (id) =>
    api.patch(`/leaves/${id}/approve`),

  reject: (id) =>
    api.patch(`/leaves/${id}/reject`),
};

// Dashboard API
export const dashboardAPI = {
  getStatistics: () =>
    api.get("/dashboard/statistics"),

  getRecentActivities: () =>
    api.get("/dashboard/activities"),
};

// File Upload API (for backend multipart storage integration)
export const uploadAPI = {
  uploadPhoto: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/uploads/photo", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  uploadDocument: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/uploads/document", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

// Export Axios Instance
export default api;

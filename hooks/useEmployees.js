
import { useState, useEffect, useCallback, useMemo } from "react";

// Custom Hook: Manage Employee Data
export default function useEmployees() {
  // Employee State
  const [employees, setEmployees] = useState([]);

  // Loading and Error States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Search State
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch Employees
  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Replace this URL with your backend API endpoint
      const response = await fetch("/api/employees");

      if (!response.ok) {
        throw new Error("Failed to fetch employees.");
      }

      const data = await response.json();

      setEmployees(Array.isArray(data) ? data : data.employees || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load Employees When Component Mounts
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Add New Employee
  const addEmployee = useCallback((employee) => {
    const newEmployee = {
      id: crypto.randomUUID(),
      ...employee,
      createdAt: new Date().toISOString(),
    };

    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ]);

    return newEmployee;
  }, []);

  // Update Employee
  const updateEmployee = useCallback((id, updatedData) => {
    setEmployees((prevEmployees) =>
      prevEmployees.map((employee) =>
        employee.id === id
          ? { ...employee, ...updatedData }
          : employee
      )
    );
  }, []);

  // Delete Employee
  const deleteEmployee = useCallback((id) => {
    setEmployees((prevEmployees) =>
      prevEmployees.filter((employee) => employee.id !== id)
    );
  }, []);

  // Search Employees
  const filteredEmployees = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return employees;

    return employees.filter((employee) =>
      [
        employee.name,
        employee.email,
        employee.department,
        employee.position,
        employee.phone,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(search)
        )
    );
  }, [employees, searchTerm]);

  // Return Hook Values and Functions
  return {
    employees,
    filteredEmployees,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    fetchEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  };
}

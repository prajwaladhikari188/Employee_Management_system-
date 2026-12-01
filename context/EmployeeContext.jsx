import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const defaultEmployees = [
  {
    id: "1",
    employeeId: "EMP-001",
    firstName: "Aarav",
    lastName: "Sharma",
    name: "Aarav Sharma",
    email: "aarav@employeehub.com",
    phone: "+977 9800000001",
    department: "IT",
    position: "Frontend Developer",
    address: "Kathmandu, Nepal",
    status: "Active",
    joiningDate: "2025-01-15",
    salary: 45000,
    createdAt: "2025-01-15T09:00:00.000Z",
  },
  {
    id: "2",
    employeeId: "EMP-002",
    firstName: "Sita",
    lastName: "Thapa",
    name: "Sita Thapa",
    email: "sita@employeehub.com",
    phone: "+977 9800000002",
    department: "HR",
    position: "HR Manager",
    address: "Lalitpur, Nepal",
    status: "Active",
    joiningDate: "2024-06-10",
    salary: 55000,
    createdAt: "2024-06-10T09:00:00.000Z",
  },
  {
    id: "3",
    employeeId: "EMP-003",
    firstName: "Rohan",
    lastName: "Adhikari",
    name: "Rohan Adhikari",
    email: "rohan@employeehub.com",
    phone: "+977 9800000003",
    department: "Finance",
    position: "Accountant",
    address: "Bhaktapur, Nepal",
    status: "On Leave",
    joiningDate: "2024-09-01",
    salary: 40000,
    createdAt: "2024-09-01T09:00:00.000Z",
  },
  {
    id: "4",
    employeeId: "EMP-004",
    firstName: "Priya",
    lastName: "Karki",
    name: "Priya Karki",
    email: "priya@employeehub.com",
    phone: "+977 9800000004",
    department: "Design",
    position: "UI Designer",
    address: "Pokhara, Nepal",
    status: "Active",
    joiningDate: "2025-03-20",
    salary: 42000,
    createdAt: "2025-03-20T09:00:00.000Z",
  },
];

// Create Employee Context
const EmployeeContext = createContext(null);

// Custom Hook
// eslint-disable-next-line react-refresh/only-export-components
export const useEmployees = () => {
  const context = useContext(EmployeeContext);

  if (!context) {
    throw new Error(
      "useEmployees must be used inside EmployeeProvider"
    );
  }

  return context;
};

// Employee Provider
export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState(() => {
    try {
      const savedEmployees = localStorage.getItem("ems_employees");
      if (savedEmployees) {
        const parsed = JSON.parse(savedEmployees);
        return Array.isArray(parsed) && parsed.length > 0
          ? parsed
          : defaultEmployees;
      }
      return defaultEmployees;
    } catch {
      return defaultEmployees;
    }
  });

  const [searchTerm, setSearchTerm] = useState("");

  // Save Employees to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "ems_employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  // Add Employee
  const addEmployee = (employeeData) => {
    const fullName =
      employeeData.name?.trim() ||
      [employeeData.firstName, employeeData.lastName]
        .filter(Boolean)
        .join(" ")
        .trim();

    const newEmployee = {
      ...employeeData,
      name: fullName,
      status: employeeData.status || "Active",
      id: crypto.randomUUID(),
      employeeId:
        employeeData.employeeId ||
        `EMP-${String(employees.length + 1).padStart(3, "0")}`,
      createdAt: new Date().toISOString(),
    };

    setEmployees((previousEmployees) => [
      newEmployee,
      ...previousEmployees,
    ]);

    return newEmployee;
  };

  // Update Employee
  const updateEmployee = (id, updatedData) => {
    const fullName =
      updatedData.name?.trim() ||
      [updatedData.firstName, updatedData.lastName]
        .filter(Boolean)
        .join(" ")
        .trim();

    setEmployees((previousEmployees) =>
      previousEmployees.map((employee) =>
        String(employee.id) === String(id)
          ? {
              ...employee,
              ...updatedData,
              ...(fullName ? { name: fullName } : {}),
            }
          : employee
      )
    );
  };

  // Delete Employee
  const deleteEmployee = (id) => {
    setEmployees((previousEmployees) =>
      previousEmployees.filter(
        (employee) => String(employee.id) !== String(id)
      )
    );
  };

  // Get Single Employee
  const getEmployeeById = (id) => {
    return employees.find(
      (employee) => String(employee.id) === String(id)
    );
  };

  // Search Employees
  const filteredEmployees = employees.filter((employee) => {
    const search = searchTerm.toLowerCase().trim();
    if (!search) return true;

    return (
      employee.name?.toLowerCase().includes(search) ||
      employee.email?.toLowerCase().includes(search) ||
      employee.department?.toLowerCase().includes(search) ||
      employee.position?.toLowerCase().includes(search)
    );
  });

  // Employee Statistics
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const onLeaveEmployees = employees.filter(
    (employee) => employee.status === "On Leave"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const value = {
    employees,
    filteredEmployees,
    searchTerm,
    setSearchTerm,
    totalEmployees,
    activeEmployees,
    onLeaveEmployees,
    inactiveEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployeeById,
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};

import {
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
    email: "aarav@employeepro.com",
    phone: "+977 9800000001",
    department: "IT",
    position: "Senior Frontend Engineer",
    address: "Kathmandu, Nepal",
    status: "Active",
    joiningDate: "2025-01-15",
    salary: 65000,
    avatar: "",
    createdAt: "2025-01-15T09:00:00.000Z",
  },
  {
    id: "2",
    employeeId: "EMP-002",
    firstName: "Sita",
    lastName: "Thapa",
    name: "Sita Thapa",
    email: "sita@employeepro.com",
    phone: "+977 9800000002",
    department: "HR",
    position: "HR Operations Manager",
    address: "Lalitpur, Nepal",
    status: "Active",
    joiningDate: "2024-06-10",
    salary: 72000,
    avatar: "",
    createdAt: "2024-06-10T09:00:00.000Z",
  },
  {
    id: "3",
    employeeId: "EMP-003",
    firstName: "Rohan",
    lastName: "Adhikari",
    name: "Rohan Adhikari",
    email: "rohan@employeepro.com",
    phone: "+977 9800000003",
    department: "Finance",
    position: "Lead Accountant",
    address: "Bhaktapur, Nepal",
    status: "On Leave",
    joiningDate: "2024-09-01",
    salary: 58000,
    avatar: "",
    createdAt: "2024-09-01T09:00:00.000Z",
  },
  {
    id: "4",
    employeeId: "EMP-004",
    firstName: "Priya",
    lastName: "Karki",
    name: "Priya Karki",
    email: "priya@employeepro.com",
    phone: "+977 9800000004",
    department: "Design",
    position: "Product UI/UX Designer",
    address: "Pokhara, Nepal",
    status: "Active",
    joiningDate: "2026-10-12",
    salary: 54000,
    avatar: "",
    createdAt: "2026-10-12T09:00:00.000Z",
  },
  {
    id: "5",
    employeeId: "EMP-005",
    firstName: "Bikash",
    lastName: "Gurung",
    name: "Bikash Gurung",
    email: "bikash@employeepro.com",
    phone: "+977 9800000005",
    department: "IT",
    position: "Cloud DevOps Architect",
    address: "Kathmandu, Nepal",
    status: "Active",
    joiningDate: "2026-11-04",
    salary: 82000,
    avatar: "",
    createdAt: "2026-11-04T09:00:00.000Z",
  },
  {
    id: "6",
    employeeId: "EMP-006",
    firstName: "Anjali",
    lastName: "Shrestha",
    name: "Anjali Shrestha",
    email: "anjali@employeepro.com",
    phone: "+977 9800000006",
    department: "Marketing",
    position: "Growth Marketing Lead",
    address: "Lalitpur, Nepal",
    status: "Active",
    joiningDate: "2025-05-18",
    salary: 52000,
    avatar: "",
    createdAt: "2025-05-18T09:00:00.000Z",
  },
  {
    id: "7",
    employeeId: "EMP-007",
    firstName: "Suman",
    lastName: "Rai",
    name: "Suman Rai",
    email: "suman@employeepro.com",
    phone: "+977 9800000007",
    department: "Sales",
    position: "Enterprise Account Executive",
    address: "Biratnagar, Nepal",
    status: "Inactive",
    joiningDate: "2023-11-20",
    salary: 48000,
    avatar: "",
    createdAt: "2023-11-20T09:00:00.000Z",
  },
  {
    id: "8",
    employeeId: "EMP-008",
    firstName: "Kiran",
    lastName: "Magar",
    name: "Kiran Magar",
    email: "kiran@employeepro.com",
    phone: "+977 9800000008",
    department: "Operations",
    position: "Operations Coordinator",
    address: "Butwal, Nepal",
    status: "Active",
    joiningDate: "2026-11-18",
    salary: 46000,
    avatar: "",
    createdAt: "2026-11-18T09:00:00.000Z",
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
      employee.employeeId?.toLowerCase().includes(search) ||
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

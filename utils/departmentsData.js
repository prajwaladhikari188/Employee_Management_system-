export const INITIAL_DEPARTMENTS = [
  {
    id: 1,
    name: "Human Resources (HR)",
    code: "HR",
    aliases: ["hr", "human resources", "human resources (hr)"],
    manager: "Sarah Johnson",
    status: "Active",
    seededBaseline: 11,
    description: "Talent acquisition, employee relations, onboarding, and HR policy.",
  },
  {
    id: 2,
    name: "Information Technology (IT)",
    code: "IT",
    aliases: ["it", "information technology", "information technology (it)"],
    manager: "David Smith",
    status: "Active",
    seededBaseline: 16,
    description: "Software engineering, cloud infrastructure, cybersecurity, and IT support.",
  },
  {
    id: 3,
    name: "Finance & Accounting",
    code: "FIN",
    aliases: ["finance", "finance & accounting", "accounting"],
    manager: "Michael Brown",
    status: "Active",
    seededBaseline: 9,
    description: "Financial planning, payroll governance, budgeting, and auditing.",
  },
  {
    id: 4,
    name: "Marketing",
    code: "MKT",
    aliases: ["marketing", "growth"],
    manager: "Emily Davis",
    status: "Active",
    seededBaseline: 13,
    description: "Brand strategy, digital campaigns, content, and product marketing.",
  },
  {
    id: 5,
    name: "Sales",
    code: "SLS",
    aliases: ["sales"],
    manager: "James Wilson",
    status: "Active",
    seededBaseline: 19,
    description: "Enterprise revenue, client partnerships, and account management.",
  },
  {
    id: 6,
    name: "Operations",
    code: "OPS",
    aliases: ["operations", "ops"],
    manager: "Robert Taylor",
    status: "Active",
    seededBaseline: 15,
    description: "Daily business operations, logistics, and process optimization.",
  },
  {
    id: 7,
    name: "Customer Support",
    code: "CS",
    aliases: ["customer support", "support"],
    manager: "Jessica Miller",
    status: "Active",
    seededBaseline: 15,
    description: "Customer success, technical helpdesk, and SLA management.",
  },
  {
    id: 8,
    name: "Administration",
    code: "ADM",
    aliases: ["administration", "admin"],
    manager: "Daniel Anderson",
    status: "Active",
    seededBaseline: 8,
    description: "Workplace facilities, vendor coordination, and executive administration.",
  },
  {
    id: 9,
    name: "Research & Development",
    code: "RND",
    aliases: ["research & development", "r&d", "design"],
    manager: "Sophia Martinez",
    status: "Active",
    seededBaseline: 10,
    description: "Product innovation, UX research, prototyping, and R&D initiatives.",
  },
  {
    id: 10,
    name: "Legal & Compliance",
    code: "LGL",
    aliases: ["legal & compliance", "legal", "compliance"],
    manager: "William Thomas",
    status: "Active",
    seededBaseline: 6,
    description: "Corporate governance, contracts, labor law, and regulatory compliance.",
  },
];

export const DEPARTMENTS_STORAGE_KEY = "ems_departments";

export function loadDepartments() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(DEPARTMENTS_STORAGE_KEY) || "null"
    );
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
  } catch {
    // Fall back to initial sample departments.
  }
  return INITIAL_DEPARTMENTS;
}

export function doesEmployeeMatchDepartment(employee, department) {
  const empDept = (employee?.department || "").trim().toLowerCase();
  if (!empDept) return false;

  const deptName = (department?.name || "").trim().toLowerCase();
  const deptCode = (department?.code || "").trim().toLowerCase();
  const aliases = Array.isArray(department?.aliases)
    ? department.aliases.map((a) => a.toLowerCase())
    : [];

  return (
    empDept === deptName ||
    (deptCode && empDept === deptCode) ||
    aliases.includes(empDept) ||
    deptName.includes(empDept)
  );
}

export function getDepartmentMetrics(department, employees = []) {
  const matchedEmployees = employees.filter((emp) =>
    doesEmployeeMatchDepartment(emp, department)
  );
  const baseline = Number(department?.seededBaseline) || 0;
  return {
    matchedEmployees,
    totalCount: baseline + matchedEmployees.length,
  };
}

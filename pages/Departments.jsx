import { useState } from "react";
import { Building2, Plus, Users, Trash2 } from "lucide-react";
import ConfirmDialog from "../components/Common/ConfirmDialog";
import { useToast } from "../context/ToastContext";

const initialDepartments = [
  { id: 1, name: "Information Technology", manager: "Aarav Sharma", employees: 35 },
  { id: 2, name: "Human Resources", manager: "Sita Thapa", employees: 12 },
  { id: 3, name: "Finance", manager: "Rohan Adhikari", employees: 18 },
  { id: 4, name: "Marketing", manager: "Anjali Shrestha", employees: 24 },
  { id: 5, name: "Design", manager: "Priya Karki", employees: 10 },
  { id: 6, name: "Operations", manager: "Kiran Magar", employees: 16 },
];

export default function Departments() {
  const { showToast } = useToast();
  const [departments, setDepartments] = useState(initialDepartments);
  const [name, setName] = useState("");
  const [manager, setManager] = useState("");
  const [deptToDelete, setDeptToDelete] = useState(null);

  const addDepartment = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const cleanName = name.trim();
    setDepartments((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: cleanName,
        manager: manager.trim() || "Not Assigned",
        employees: 0,
      },
    ]);

    setName("");
    setManager("");
    showToast(`Department "${cleanName}" created.`, "success");
  };

  const confirmDelete = () => {
    if (!deptToDelete) return;
    const deletedName = deptToDelete.name;
    setDepartments((prev) => prev.filter((d) => d.id !== deptToDelete.id));
    setDeptToDelete(null);
    showToast(`Department "${deletedName}" removed.`, "success");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Departments</h1>
          <p>Organize and manage company departments and leads.</p>
        </div>
      </div>

      <form className="content-card inline-form" onSubmit={addDepartment}>
        <h2>Create Department</h2>
        <div className="form-grid">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Department name"
            aria-label="Department name"
            required
          />
          <input
            value={manager}
            onChange={(e) => setManager(e.target.value)}
            placeholder="Department manager"
            aria-label="Department manager"
          />
          <button className="primary-btn" type="submit">
            <Plus size={17} /> Add Department
          </button>
        </div>
      </form>

      <div className="department-grid">
        {departments.map((department) => (
          <div className="content-card department-card" key={department.id}>
            <div className="stat-icon">
              <Building2 size={22} />
            </div>
            <h2>{department.name}</h2>
            <p>Lead: {department.manager}</p>
            <div className="department-footer">
              <span>
                <Users size={16} /> {department.employees} Employees
              </span>
              <button
                type="button"
                onClick={() => setDeptToDelete(department)}
                aria-label={`Delete ${department.name}`}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={Boolean(deptToDelete)}
        onClose={() => setDeptToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Department"
        message={`Are you sure you want to delete ${
          deptToDelete?.name || "this department"
        }?`}
        confirmText="Delete"
      />
    </div>
  );
}

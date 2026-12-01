
import React, { useState } from "react";
import { Building2, Plus, Users, Trash2 } from "lucide-react";

const initialDepartments = [
  { id: 1, name: "Information Technology", manager: "Aarav Sharma", employees: 35 },
  { id: 2, name: "Human Resources", manager: "Sita Thapa", employees: 12 },
  { id: 3, name: "Finance", manager: "Rohan Adhikari", employees: 18 },
  { id: 4, name: "Marketing", manager: "Priya Karki", employees: 24 },
];

export default function Departments() {
  const [departments, setDepartments] = useState(initialDepartments);
  const [name, setName] = useState("");
  const [manager, setManager] = useState("");

  const addDepartment = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setDepartments([
      ...departments,
      { id: Date.now(), name, manager: manager || "Not Assigned", employees: 0 },
    ]);

    setName("");
    setManager("");
  };

  const deleteDepartment = (id) => {
    if (window.confirm("Delete this department?")) {
      setDepartments(departments.filter((d) => d.id !== id));
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Departments</h1>
          <p>Organize and manage company departments.</p>
        </div>
      </div>

      <form className="content-card inline-form" onSubmit={addDepartment}>
        <h2>Create Department</h2>
        <div className="form-grid">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Department name" required />
          <input value={manager} onChange={(e) => setManager(e.target.value)} placeholder="Department manager" />
          <button className="primary-btn" type="submit"><Plus size={17} /> Add Department</button>
        </div>
      </form>

      <div className="department-grid">
        {departments.map((department) => (
          <div className="content-card department-card" key={department.id}>
            <div className="stat-icon"><Building2 size={24} /></div>
            <h2>{department.name}</h2>
            <p>Manager: {department.manager}</p>
            <div className="department-footer">
              <span><Users size={17} /> {department.employees} Employees</span>
              <button onClick={() => deleteDepartment(department.id)} aria-label="Delete department">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Eye, Pencil, Trash2 } from "lucide-react";
import { useEmployees } from "../../context/EmployeeContext";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

export default function Employees() {
  const {
    filteredEmployees,
    searchTerm,
    setSearchTerm,
    deleteEmployee,
  } = useEmployees();

  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const handleConfirmDelete = () => {
    if (employeeToDelete) {
      deleteEmployee(employeeToDelete.id);
      setEmployeeToDelete(null);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Employees</h1>
          <p>Manage and organize your employee records.</p>
        </div>
        <Link to="/employees/add" className="primary-btn">
          <Plus size={18} /> Add Employee
        </Link>
      </div>

      <div className="content-card">
        <div className="toolbar">
          <h2>All Employees ({filteredEmployees.length})</h2>
          <div className="search-box">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search employees..."
              aria-label="Search employees"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <strong>{emp.name}</strong>
                    <small>{emp.email}</small>
                  </td>
                  <td>{emp.department}</td>
                  <td>{emp.position}</td>
                  <td>
                    <span
                      className={`status ${
                        emp.status === "Active"
                          ? "active"
                          : emp.status === "On Leave"
                          ? "pending"
                          : "danger"
                      }`}
                    >
                      {emp.status || "Active"}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/employees/${emp.id}`}
                        title="View"
                        aria-label={`View ${emp.name}`}
                      >
                        <Eye size={17} />
                      </Link>
                      <Link
                        to={`/employees/add?id=${emp.id}`}
                        title="Edit"
                        aria-label={`Edit ${emp.name}`}
                      >
                        <Pencil size={17} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setEmployeeToDelete(emp)}
                        title="Delete"
                        aria-label={`Delete ${emp.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-table-cell">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(employeeToDelete)}
        onClose={() => setEmployeeToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Employee"
        message={`Are you sure you want to delete ${
          employeeToDelete?.name || "this employee"
        }? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
}

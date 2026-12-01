
import React from "react";
import "./EmployeeTable.css";

export default function EmployeeTable({
  employees = [],
  onEdit,
  onDelete,
  loading = false,
}) {
  if (loading) {
    return <div className="employee-table-message">Loading employees...</div>;
  }

  if (!employees.length) {
    return (
      <div className="employee-table-message">
        <h3>No Employees Found</h3>
        <p>Add a new employee to get started.</p>
      </div>
    );
  }

  return (
    <div className="employee-table-container">
      <div className="employee-table-header">
        <div>
          <h2>Employee Directory</h2>
          <p>Manage and monitor your employees.</p>
        </div>

        <span className="employee-count">
          {employees.length} Employees
        </span>
      </div>

      <div className="employee-table-scroll">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Employee ID</th>
              <th>Department</th>
              <th>Position</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>
                  <div className="employee-info">
                    <div className="employee-avatar">
                      {employee.name?.charAt(0)?.toUpperCase() || "E"}
                    </div>
                    <span>{employee.name}</span>
                  </div>
                </td>

                <td>{employee.employeeId || "N/A"}</td>
                <td>{employee.department || "N/A"}</td>
                <td>{employee.position || "N/A"}</td>
                <td>{employee.email || "N/A"}</td>

                <td>
                  <span
                    className={`employee-status ${
                      employee.status?.toLowerCase() || "active"
                    }`}
                  >
                    {employee.status || "Active"}
                  </span>
                </td>

                <td>
                  <div className="employee-actions">
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => onEdit?.(employee)}
                      aria-label={`Edit ${employee.name}`}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => onDelete?.(employee)}
                      aria-label={`Delete ${employee.name}`}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

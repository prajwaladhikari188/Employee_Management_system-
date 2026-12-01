
import React from "react";
import "./EmployeeCard.css";

export default function EmployeeCard({
  employee,
  onEdit,
  onDelete,
}) {
  if (!employee) return null;

  const initials = employee.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "E";

  const statusClass = (employee.status || "Active")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <article className="employee-card">
      <div className="employee-card-top">
        <div className="employee-card-avatar">
          {initials}
        </div>

        <span className={`employee-card-status ${statusClass}`}>
          {employee.status || "Active"}
        </span>
      </div>

      <div className="employee-card-content">
        <h3>{employee.name}</h3>
        <p className="employee-card-position">
          {employee.position || "No Position"}
        </p>

        <div className="employee-card-details">
          <div>
            <span>Employee ID</span>
            <strong>{employee.employeeId || "N/A"}</strong>
          </div>

          <div>
            <span>Department</span>
            <strong>{employee.department || "N/A"}</strong>
          </div>

          <div>
            <span>Email</span>
            <strong className="employee-card-email">
              {employee.email || "N/A"}
            </strong>
          </div>

          <div>
            <span>Phone</span>
            <strong>{employee.phone || "N/A"}</strong>
          </div>
        </div>
      </div>

      <div className="employee-card-actions">
        <button
          type="button"
          className="card-edit-btn"
          onClick={() => onEdit?.(employee)}
        >
          Edit Employee
        </button>

        <button
          type="button"
          className="card-delete-btn"
          onClick={() => onDelete?.(employee)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

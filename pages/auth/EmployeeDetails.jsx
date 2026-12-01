import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Pencil,
} from "lucide-react";
import { useEmployees } from "../../context/EmployeeContext";

export default function EmployeeDetails() {
  const { id } = useParams();
  const { getEmployeeById } = useEmployees();
  const employee = getEmployeeById(id);

  if (!employee) {
    return (
      <div className="page-container">
        <div className="content-card empty-state-card">
          <h2>Employee not found</h2>
          <p>The requested employee record could not be found.</p>
          <Link to="/employees" className="primary-btn">
            <ArrowLeft size={17} /> Back to Employees
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <Link to="/employees" className="back-link">
            <ArrowLeft size={17} /> Back to Employees
          </Link>
          <h1>Employee Details</h1>
          <p>View complete employee information.</p>
        </div>
        <div className="page-header-actions">
          <span
            className={`status ${
              employee.status === "Active"
                ? "active"
                : employee.status === "On Leave"
                ? "pending"
                : "danger"
            }`}
          >
            {employee.status || "Active"}
          </span>
          <Link
            to={`/employees/add?id=${employee.id}`}
            className="secondary-btn"
          >
            <Pencil size={16} /> Edit
          </Link>
        </div>
      </div>

      <section className="content-card profile-card">
        <div className="profile-avatar">
          {employee.name?.charAt(0)?.toUpperCase() || "E"}
        </div>
        <div>
          <h2>{employee.name}</h2>
          <p>{employee.position || "N/A"}</p>
          <small>{employee.employeeId || employee.id}</small>
        </div>
      </section>

      <section className="content-card">
        <h2>Personal Information</h2>
        <div className="details-grid">
          <div>
            <Mail size={18} />
            <span>Email</span>
            <strong>{employee.email || "N/A"}</strong>
          </div>
          <div>
            <Phone size={18} />
            <span>Phone</span>
            <strong>{employee.phone || "N/A"}</strong>
          </div>
          <div>
            <MapPin size={18} />
            <span>Address</span>
            <strong>{employee.address || "N/A"}</strong>
          </div>
          <div>
            <Briefcase size={18} />
            <span>Department</span>
            <strong>{employee.department || "N/A"}</strong>
          </div>
          <div>
            <Briefcase size={18} />
            <span>Joining Date</span>
            <strong>{employee.joiningDate || "N/A"}</strong>
          </div>
          <div>
            <Briefcase size={18} />
            <span>Monthly Salary</span>
            <strong>
              {employee.salary !== undefined && employee.salary !== ""
                ? `Rs. ${Number(employee.salary).toLocaleString("en-IN")}`
                : "N/A"}
            </strong>
          </div>
        </div>
      </section>
    </div>
  );
}

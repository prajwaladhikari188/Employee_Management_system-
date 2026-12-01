
import React, { useEffect, useState } from "react";
import "./EmployeeForm.css";

const initialForm = {
  name: "",
  employeeId: "",
  email: "",
  phone: "",
  department: "",
  position: "",
  salary: "",
  joiningDate: "",
  status: "Active",
};

export default function EmployeeForm({
  employee = null,
  onSubmit,
  onCancel,
}) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(employee ? { ...initialForm, ...employee } : initialForm);
    setErrors({});
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required";
    }

    if (!formData.employeeId.trim()) {
      newErrors.employeeId = "Employee ID is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.department) {
      newErrors.department = "Please select a department";
    }

    if (!formData.position.trim()) {
      newErrors.position = "Position is required";
    }

    if (
      formData.salary === "" ||
      !Number.isFinite(Number(formData.salary)) ||
      Number(formData.salary) < 0
    ) {
      newErrors.salary = "Enter a valid salary";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    onSubmit?.({
      ...formData,
      salary: Number(formData.salary),
    });
  };

  return (
    <div className="employee-form-container">
      <div className="employee-form-header">
        <h2>{employee ? "Update Employee" : "Add New Employee"}</h2>
        <p>Enter the employee information below.</p>
      </div>

      <form onSubmit={handleSubmit} className="employee-form">
        <div className="employee-form-grid">

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
            />
            {errors.name && <small>{errors.name}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="employeeId">Employee ID *</label>
            <input
              id="employeeId"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              placeholder="EMP-001"
            />
            {errors.employeeId && <small>{errors.employeeId}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="employee@example.com"
            />
            {errors.email && <small>{errors.email}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">Human Resources</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Operations">Operations</option>
            </select>
            {errors.department && <small>{errors.department}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="position">Job Position *</label>
            <input
              id="position"
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="Enter job position"
            />
            {errors.position && <small>{errors.position}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="salary">Monthly Salary (NPR) *</label>
            <input
              id="salary"
              type="number"
              min="0"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="Enter salary"
            />
            {errors.salary && <small>{errors.salary}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="joiningDate">Joining Date</label>
            <input
              id="joiningDate"
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Employment Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
        </div>

        <div className="employee-form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>

          <button type="submit" className="submit-btn">
            {employee ? "Update Employee" : "Save Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

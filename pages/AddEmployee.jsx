import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { useEmployees } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";
import FileUploader from "../components/Common/FileUploader";

const initialForm = {
  employeeId: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  department: "",
  position: "",
  joiningDate: "",
  salary: "",
  status: "Active",
  avatar: "",
  avatarMeta: null,
  documents: [],
  address: "",
};

const DEPT_NORMALIZE_MAP = {
  IT: "Information Technology (IT)",
  HR: "Human Resources (HR)",
  Finance: "Finance & Accounting",
  Design: "Research & Development",
};

function buildInitialForm(existingEmployee) {
  if (!existingEmployee) return initialForm;
  const nameParts = (existingEmployee.name || "").trim().split(/\s+/);
  const firstName = existingEmployee.firstName || nameParts[0] || "";
  const lastName =
    existingEmployee.lastName || nameParts.slice(1).join(" ") || "";

  return {
    employeeId: existingEmployee.employeeId || "",
    firstName,
    lastName,
    email: existingEmployee.email || "",
    phone: existingEmployee.phone || "",
    department:
      DEPT_NORMALIZE_MAP[existingEmployee.department] ||
      existingEmployee.department ||
      "",
    position: existingEmployee.position || "",
    joiningDate: existingEmployee.joiningDate || "",
    salary: existingEmployee.salary ?? "",
    status: existingEmployee.status || "Active",
    avatar: existingEmployee.avatar || "",
    avatarMeta: existingEmployee.avatarMeta || null,
    documents: Array.isArray(existingEmployee.documents)
      ? existingEmployee.documents
      : [],
    address: existingEmployee.address || "",
  };
}

export default function AddEmployee() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");
  const { addEmployee, updateEmployee, getEmployeeById } = useEmployees();
  const { showToast } = useToast();
  const existingEmployee = editId ? getEmployeeById(editId) : null;

  const [form, setForm] = useState(() => buildInitialForm(existingEmployee));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (dataUrl, meta) => {
    setForm((prev) => ({
      ...prev,
      avatar: dataUrl,
      avatarMeta: meta,
    }));
  };

  const handleDocumentsChange = (nextDocs) => {
    setForm((prev) => ({
      ...prev,
      documents: nextDocs,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      name: `${form.firstName} ${form.lastName}`.trim(),
      salary: Number(form.salary) || 0,
    };

    if (existingEmployee) {
      updateEmployee(existingEmployee.id, payload);
      showToast(`${payload.name} updated successfully.`, "success");
    } else {
      addEmployee(payload);
      showToast(`${payload.name} added to directory.`, "success");
    }

    navigate("/employees");
  };

  const initials =
    `${form.firstName?.[0] || ""}${form.lastName?.[0] || ""}`.toUpperCase() ||
    "EM";

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <Link to="/employees" className="back-link">
            <ArrowLeft size={17} /> Back to Employees
          </Link>
          <h1>{existingEmployee ? "Edit Employee" : "Add New Employee"}</h1>
          <p>
            {existingEmployee
              ? "Update employee profile, photo, documents, and employment details."
              : "Onboard a new employee with photo and document uploads."}
          </p>
        </div>
      </div>

      <form className="content-card employee-form" onSubmit={handleSubmit}>
        <h2>Profile Photo</h2>
        <FileUploader
          variant="avatar"
          label="Employee Profile Photo"
          initials={initials}
          value={form.avatar}
          fileMeta={form.avatarMeta}
          onChange={handleAvatarChange}
        />

        <h2>Personal Information</h2>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="firstName">First Name *</label>
            <input
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              placeholder="First name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name *</label>
            <input
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
              placeholder="Last name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="employee@employeepro.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="+977 98XXXXXXXX"
            />
          </div>
        </div>

        <h2>Employment Information</h2>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="employeeId">Employee ID</label>
            <input
              id="employeeId"
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              placeholder="Auto-generated if blank (e.g. EMP-009)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="Human Resources (HR)">Human Resources (HR)</option>
              <option value="Information Technology (IT)">Information Technology (IT)</option>
              <option value="Finance & Accounting">Finance &amp; Accounting</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Operations">Operations</option>
              <option value="Customer Support">Customer Support</option>
              <option value="Administration">Administration</option>
              <option value="Research & Development">Research &amp; Development</option>
              <option value="Legal & Compliance">Legal &amp; Compliance</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="position">Job Position *</label>
            <input
              id="position"
              name="position"
              value={form.position}
              onChange={handleChange}
              required
              placeholder="Job title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="joiningDate">Joining Date *</label>
            <input
              id="joiningDate"
              type="date"
              name="joiningDate"
              value={form.joiningDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="salary">Monthly Salary (NPR) *</label>
            <input
              id="salary"
              type="number"
              min="0"
              name="salary"
              value={form.salary}
              onChange={handleChange}
              required
              placeholder="45000"
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Employment Status</label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="address">Address</label>
          <textarea
            id="address"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter full address"
            rows="3"
          />
        </div>

        <h2>Employee Documents</h2>
        <FileUploader
          variant="documents"
          label="ID Proof, Resume, Offer Letter &amp; Certificates"
          documents={form.documents}
          onDocumentsChange={handleDocumentsChange}
        />

        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => navigate("/employees")}
          >
            Cancel
          </button>
          <button type="submit" className="primary-btn">
            <Save size={17} />{" "}
            {existingEmployee ? "Update Employee" : "Save Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

import { useEffect, useState } from "react";
import { CalendarDays, Check, X, Plus } from "lucide-react";
import Modal from "../components/Common/Modal";
import { useEmployees } from "../context/EmployeeContext";

const initialRequests = [
  { id: 1, name: "Aarav Sharma", type: "Annual Leave", from: "2026-12-05", to: "2026-12-08", reason: "Family trip", status: "Pending" },
  { id: 2, name: "Sita Thapa", type: "Sick Leave", from: "2026-12-02", to: "2026-12-03", reason: "Medical checkup", status: "Approved" },
  { id: 3, name: "Priya Karki", type: "Casual Leave", from: "2026-12-10", to: "2026-12-11", reason: "Personal errands", status: "Rejected" },
];

const leaveTypes = [
  "Annual Leave",
  "Sick Leave",
  "Casual Leave",
  "Maternity / Paternity Leave",
  "Emergency Leave",
  "Unpaid Leave",
];

const STORAGE_KEY = "ems_leave_requests";

const createInitialForm = () => ({
  name: "",
  type: "Annual Leave",
  from: new Date().toISOString().split("T")[0],
  to: new Date().toISOString().split("T")[0],
  reason: "",
});

export default function LeaveManagement() {
  const { employees } = useEmployees();

  const [requests, setRequests] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return Array.isArray(saved) && saved.length > 0 ? saved : initialRequests;
    } catch {
      return initialRequests;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(createInitialForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // Ignore storage write errors.
    }
  }, [requests]);

  const updateRequest = (id, status) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
  };

  const openModal = () => {
    setFormData(createInitialForm());
    setFormError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormError("");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "from" && next.to && next.to < value) {
        next.to = value;
      }
      return next;
    });
    setFormError("");
  };

  const handleSubmitLeave = (e) => {
    e.preventDefault();

    const employeeName = formData.name.trim();
    if (!employeeName) {
      setFormError("Please enter or select an employee name.");
      return;
    }

    if (!formData.from || !formData.to) {
      setFormError("Please select both start and end dates.");
      return;
    }

    if (formData.to < formData.from) {
      setFormError("End date cannot be earlier than start date.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      name: employeeName,
      type: formData.type,
      from: formData.from,
      to: formData.to,
      reason: formData.reason.trim(),
      status: "Pending",
    };

    setRequests((prev) => [newRequest, ...prev]);
    closeModal();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Leave Management</h1>
          <p>Review employee leave requests and approvals.</p>
        </div>
        <button type="button" className="primary-btn" onClick={openModal}>
          <Plus size={18} /> New Leave Request
        </button>
      </div>

      <div className="stats-grid">
        {["Pending", "Approved", "Rejected"].map((status) => (
          <div className="stat-card" key={status}>
            <p>{status} Requests</p>
            <h2>{requests.filter((r) => r.status === status).length}</h2>
          </div>
        ))}
      </div>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Leave Requests</h2>
            <p>Employee leave application history</p>
          </div>
          <CalendarDays size={22} />
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave Type</th>
                <th>From</th>
                <th>To</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td>
                    <strong>{request.name}</strong>
                    {request.reason && <small>{request.reason}</small>}
                  </td>
                  <td>{request.type}</td>
                  <td>{request.from}</td>
                  <td>{request.to}</td>
                  <td>
                    <span
                      className={`status ${
                        request.status === "Approved"
                          ? "active"
                          : request.status === "Pending"
                          ? "pending"
                          : "danger"
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td>
                    {request.status === "Pending" ? (
                      <div className="action-buttons">
                        <button
                          type="button"
                          onClick={() => updateRequest(request.id, "Approved")}
                          title="Approve"
                          aria-label={`Approve leave request for ${request.name}`}
                        >
                          <Check size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateRequest(request.id, "Rejected")}
                          title="Reject"
                          aria-label={`Reject leave request for ${request.name}`}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="New Leave Request"
        size="medium"
      >
        <form id="leave-request-form" onSubmit={handleSubmitLeave} className="leave-request-form">
          {formError && (
            <div className="leave-form-error" role="alert">
              {formError}
            </div>
          )}

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="leave-employee">Employee Name *</label>
              <input
                id="leave-employee"
                name="name"
                list="leave-employee-options"
                placeholder="Select or type employee name"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
              <datalist id="leave-employee-options">
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.name} />
                ))}
              </datalist>
            </div>

            <div className="form-group">
              <label htmlFor="leave-type">Leave Type *</label>
              <select
                id="leave-type"
                name="type"
                value={formData.type}
                onChange={handleFormChange}
                required
              >
                {leaveTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="leave-from">From Date *</label>
              <input
                id="leave-from"
                type="date"
                name="from"
                value={formData.from}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="leave-to">To Date *</label>
              <input
                id="leave-to"
                type="date"
                name="to"
                min={formData.from}
                value={formData.to}
                onChange={handleFormChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="leave-reason">Reason</label>
            <textarea
              id="leave-reason"
              name="reason"
              rows="3"
              placeholder="Briefly describe the reason for leave..."
              value={formData.reason}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={closeModal}
            >
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              Submit Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

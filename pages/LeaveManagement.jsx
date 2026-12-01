
import React, { useState } from "react";
import { CalendarDays, Check, X, Plus } from "lucide-react";

const initialRequests = [
  { id: 1, name: "Aarav Sharma", type: "Annual Leave", from: "2026-12-05", to: "2026-12-08", status: "Pending" },
  { id: 2, name: "Sita Thapa", type: "Sick Leave", from: "2026-12-02", to: "2026-12-03", status: "Approved" },
  { id: 3, name: "Priya Karki", type: "Casual Leave", from: "2026-12-10", to: "2026-12-11", status: "Rejected" },
];

export default function LeaveManagement() {
  const [requests, setRequests] = useState(initialRequests);

  const updateRequest = (id, status) => {
    setRequests((prev) =>
      prev.map((request) => request.id === id ? { ...request, status } : request)
    );
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Leave Management</h1>
          <p>Review employee leave requests and approvals.</p>
        </div>
        <button className="primary-btn" onClick={() => alert("Connect leave request form.")}>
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
                  <td><strong>{request.name}</strong></td>
                  <td>{request.type}</td>
                  <td>{request.from}</td>
                  <td>{request.to}</td>
                  <td><span className={`status ${request.status === "Approved" ? "active" : request.status === "Pending" ? "pending" : "danger"}`}>{request.status}</span></td>
                  <td>
                    {request.status === "Pending" ? (
                      <div className="action-buttons">
                        <button onClick={() => updateRequest(request.id, "Approved")} title="Approve"><Check /></button>
                        <button onClick={() => updateRequest(request.id, "Rejected")} title="Reject"><X /></button>
                      </div>
                    ) : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}


import React, { useState } from "react";
import { CalendarDays, Clock, Search } from "lucide-react";

const initialRecords = [
  { id: 1, name: "Aarav Sharma", department: "IT", checkIn: "09:00 AM", checkOut: "05:00 PM", status: "Present" },
  { id: 2, name: "Sita Thapa", department: "HR", checkIn: "09:15 AM", checkOut: "05:00 PM", status: "Late" },
  { id: 3, name: "Rohan Adhikari", department: "Finance", checkIn: "-", checkOut: "-", status: "Absent" },
  { id: 4, name: "Priya Karki", department: "Design", checkIn: "08:55 AM", checkOut: "05:10 PM", status: "Present" },
];

export default function Attendance() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const updateStatus = (id, status) => {
    setRecords((prev) =>
      prev.map((item) => item.id === id ? { ...item, status } : item)
    );
  };

  const filtered = records.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Monitor employee attendance and working hours.</p>
        </div>
        <span className="date-label"><CalendarDays size={17} /> Attendance Records</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><p>Present</p><h2>{records.filter(r => r.status === "Present").length}</h2></div>
        <div className="stat-card"><p>Late</p><h2>{records.filter(r => r.status === "Late").length}</h2></div>
        <div className="stat-card"><p>Absent</p><h2>{records.filter(r => r.status === "Absent").length}</h2></div>
      </div>

      <section className="content-card">
        <div className="toolbar">
          <h2>Daily Attendance</h2>
          <div className="toolbar-controls">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <div className="search-box">
              <Search size={18} />
              <input placeholder="Search employee..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.department}</td>
                  <td>{item.checkIn}</td>
                  <td>{item.checkOut}</td>
                  <td><span className={`status ${item.status === "Present" ? "active" : item.status === "Late" ? "pending" : "danger"}`}>{item.status}</span></td>
                  <td>
                    <select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)}>
                      <option>Present</option>
                      <option>Late</option>
                      <option>Absent</option>
                    </select>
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

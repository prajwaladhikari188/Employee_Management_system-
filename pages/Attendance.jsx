import { useEffect, useState } from "react";
import { CalendarDays, Search } from "lucide-react";

const initialRecords = [
  { id: 1, name: "Aarav Sharma", department: "IT", checkIn: "09:00 AM", checkOut: "05:00 PM", status: "Present" },
  { id: 2, name: "Sita Thapa", department: "HR", checkIn: "09:15 AM", checkOut: "05:00 PM", status: "Late" },
  { id: 3, name: "Rohan Adhikari", department: "Finance", checkIn: "-", checkOut: "-", status: "Absent" },
  { id: 4, name: "Priya Karki", department: "Design", checkIn: "08:55 AM", checkOut: "05:10 PM", status: "Present" },
  { id: 5, name: "Bikash Gurung", department: "IT", checkIn: "08:50 AM", checkOut: "05:05 PM", status: "Present" },
  { id: 6, name: "Anjali Shrestha", department: "Marketing", checkIn: "09:22 AM", checkOut: "05:15 PM", status: "Late" },
  { id: 7, name: "Suman Rai", department: "Sales", checkIn: "09:02 AM", checkOut: "05:00 PM", status: "Present" },
  { id: 8, name: "Kiran Magar", department: "Operations", checkIn: "08:48 AM", checkOut: "05:00 PM", status: "Present" },
  { id: 9, name: "Nisha Tamang", department: "HR", checkIn: "08:58 AM", checkOut: "05:05 PM", status: "Present" },
  { id: 10, name: "Prakash Poudel", department: "Finance", checkIn: "09:28 AM", checkOut: "05:20 PM", status: "Late" },
  { id: 11, name: "Manisha Basnet", department: "Customer Support", checkIn: "08:57 AM", checkOut: "05:00 PM", status: "Present" },
  { id: 12, name: "Dipesh Khadka", department: "IT", checkIn: "-", checkOut: "-", status: "Absent" },
  { id: 13, name: "Sabina Bhandari", department: "Design", checkIn: "08:59 AM", checkOut: "05:02 PM", status: "Present" },
  { id: 14, name: "Nabin Joshi", department: "Sales", checkIn: "09:18 AM", checkOut: "05:10 PM", status: "Late" },
  { id: 15, name: "Pooja Limbu", department: "Marketing", checkIn: "08:54 AM", checkOut: "05:00 PM", status: "Present" },
  { id: 16, name: "Ramesh Pandey", department: "Administration", checkIn: "08:45 AM", checkOut: "04:58 PM", status: "Present" },
  { id: 17, name: "Sunita Subedi", department: "Operations", checkIn: "-", checkOut: "-", status: "Absent" },
  { id: 18, name: "Ashish Maharjan", department: "IT", checkIn: "09:00 AM", checkOut: "05:08 PM", status: "Present" },
  { id: 19, name: "Kabita Neupane", department: "Customer Support", checkIn: "09:12 AM", checkOut: "05:05 PM", status: "Late" },
  { id: 20, name: "Sandesh Bhattarai", department: "Finance", checkIn: "08:56 AM", checkOut: "05:00 PM", status: "Present" },
];

const STORAGE_KEY = "ems_attendance_by_date";

function loadAttendanceForDate(dateKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (Array.isArray(saved[dateKey]) && saved[dateKey].length >= initialRecords.length) {
      return saved[dateKey];
    }
  } catch {
    // Ignore storage read errors and fall back to demo data.
  }
  return initialRecords;
}

export default function Attendance() {
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [records, setRecords] = useState(() => loadAttendanceForDate(
    new Date().toISOString().split("T")[0]
  ));
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      saved[date] = records;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage write errors.
    }
  }, [date, records]);

  const handleDateChange = (nextDate) => {
    setDate(nextDate);
    setRecords(loadAttendanceForDate(nextDate));
  };

  const updateStatus = (id, status) => {
    setRecords((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (status === "Absent") {
          return { ...item, status, checkIn: "-", checkOut: "-" };
        }
        return {
          ...item,
          status,
          checkIn:
            item.checkIn === "-"
              ? status === "Late"
                ? "09:20 AM"
                : "09:00 AM"
              : item.checkIn,
          checkOut: item.checkOut === "-" ? "05:00 PM" : item.checkOut,
        };
      })
    );
  };

  const filtered = records.filter((item) => {
    const query = search.toLowerCase().trim();
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.department.toLowerCase().includes(query);
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Monitor employee attendance and working hours.</p>
        </div>
        <span className="date-label">
          <CalendarDays size={17} /> Attendance Records ({records.length})
        </span>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Present</p>
          <h2>{records.filter((r) => r.status === "Present").length}</h2>
        </div>
        <div className="stat-card">
          <p>Late</p>
          <h2>{records.filter((r) => r.status === "Late").length}</h2>
        </div>
        <div className="stat-card">
          <p>Absent</p>
          <h2>{records.filter((r) => r.status === "Absent").length}</h2>
        </div>
      </div>

      <section className="content-card">
        <div className="toolbar">
          <h2>Daily Attendance ({filtered.length})</h2>
          <div className="toolbar-controls">
            <input
              type="date"
              aria-label="Attendance date"
              value={date}
              onChange={(e) => handleDateChange(e.target.value)}
            />
            <select
              aria-label="Filter by attendance status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="attendance-filter-select"
            >
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
            </select>
            <div className="search-box">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search employee..."
                aria-label="Search employee attendance"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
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
                  <td>
                    <span
                      className={`status ${
                        item.status === "Present"
                          ? "active"
                          : item.status === "Late"
                          ? "pending"
                          : "danger"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <select
                      aria-label={`Update status for ${item.name}`}
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                    >
                      <option value="Present">Present</option>
                      <option value="Late">Late</option>
                      <option value="Absent">Absent</option>
                    </select>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-table-cell">
                    No matching attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

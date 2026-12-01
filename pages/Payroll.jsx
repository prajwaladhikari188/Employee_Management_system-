import { useState } from "react";
import { Wallet, Download, Search, Users, CheckCircle2 } from "lucide-react";
import { useToast } from "../context/ToastContext";

const initialPayroll = [
  { id: 1, name: "Aarav Sharma", department: "IT", basic: 60000, allowance: 7000, deduction: 2000, status: "Paid" },
  { id: 2, name: "Sita Thapa", department: "HR", basic: 65000, allowance: 9000, deduction: 2000, status: "Paid" },
  { id: 3, name: "Rohan Adhikari", department: "Finance", basic: 52000, allowance: 6000, deduction: 1500, status: "Pending" },
  { id: 4, name: "Priya Karki", department: "Design", basic: 48000, allowance: 6000, deduction: 1500, status: "Paid" },
  { id: 5, name: "Bikash Gurung", department: "IT", basic: 74000, allowance: 10000, deduction: 2000, status: "Pending" },
  { id: 6, name: "Anjali Shrestha", department: "Marketing", basic: 47000, allowance: 5000, deduction: 1500, status: "Paid" },
];

export default function Payroll() {
  const { showToast } = useToast();
  const [payroll, setPayroll] = useState(initialPayroll);
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("2026-12");

  const filtered = payroll.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.department.toLowerCase().includes(search.toLowerCase())
  );

  const total = payroll.reduce(
    (sum, item) => sum + item.basic + item.allowance - item.deduction,
    0
  );

  const toggleStatus = (id) => {
    setPayroll((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Paid" ? "Pending" : "Paid" }
          : item
      )
    );
    showToast("Payroll payout status updated.", "success");
  };

  const downloadCSV = () => {
    const header =
      "Employee,Department,Basic Salary,Allowance,Deduction,Net Salary,Status";
    const rows = filtered.map((item) =>
      [
        item.name,
        item.department,
        item.basic,
        item.allowance,
        item.deduction,
        item.basic + item.allowance - item.deduction,
        item.status,
      ].join(",")
    );

    const csv = [header, ...rows].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `payroll-${month}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported payroll-${month}.csv`, "success");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage salaries, allowances, deductions, and monthly disbursements.</p>
        </div>
        <button type="button" className="primary-btn" onClick={downloadCSV}>
          <Download size={18} /> Export Payroll
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><Wallet size={20} /></div>
            <span className="stat-change">{month}</span>
          </div>
          <p>Total Monthly Payroll</p>
          <h2>Rs. {total.toLocaleString("en-IN")}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><Users size={20} /></div>
            <span className="stat-change">Active Cycle</span>
          </div>
          <p>Employees in Cycle</p>
          <h2>{payroll.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><CheckCircle2 size={20} /></div>
            <span className="stat-change">Disbursed</span>
          </div>
          <p>Paid Employees</p>
          <h2>{payroll.filter((p) => p.status === "Paid").length}</h2>
        </div>
      </div>

      <section className="content-card">
        <div className="toolbar">
          <h2>Salary Records</h2>
          <div className="toolbar-controls">
            <input
              type="month"
              aria-label="Payroll month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search employee..."
                aria-label="Search payroll"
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
                <th>Basic Salary</th>
                <th>Allowance</th>
                <th>Deduction</th>
                <th>Net Salary</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.department}</td>
                  <td>Rs. {item.basic.toLocaleString("en-IN")}</td>
                  <td>Rs. {item.allowance.toLocaleString("en-IN")}</td>
                  <td>Rs. {item.deduction.toLocaleString("en-IN")}</td>
                  <td>
                    <strong>
                      Rs.{" "}
                      {(
                        item.basic +
                        item.allowance -
                        item.deduction
                      ).toLocaleString("en-IN")}
                    </strong>
                  </td>
                  <td>
                    <span
                      className={`status ${
                        item.status === "Paid" ? "active" : "pending"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="secondary-btn btn-compact"
                      onClick={() => toggleStatus(item.id)}
                    >
                      {item.status === "Paid" ? "Mark Pending" : "Mark Paid"}
                    </button>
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

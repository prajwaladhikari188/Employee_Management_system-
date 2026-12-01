
import React, { useState } from "react";
import { Wallet, Download, Search } from "lucide-react";

const initialPayroll = [
  { id: 1, name: "Aarav Sharma", department: "IT", basic: 45000, allowance: 5000, deduction: 2000 },
  { id: 2, name: "Sita Thapa", department: "HR", basic: 55000, allowance: 7000, deduction: 3000 },
  { id: 3, name: "Rohan Adhikari", department: "Finance", basic: 40000, allowance: 4000, deduction: 1500 },
  { id: 4, name: "Priya Karki", department: "Design", basic: 42000, allowance: 5000, deduction: 2000 },
];

export default function Payroll() {
  const [payroll, setPayroll] = useState(initialPayroll);
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("2026-11");

  const filtered = payroll.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = payroll.reduce(
    (sum, item) => sum + item.basic + item.allowance - item.deduction, 0
  );

  const downloadCSV = () => {
    const header = "Employee,Department,Basic Salary,Allowance,Deduction,Net Salary";
    const rows = filtered.map((item) =>
      [item.name, item.department, item.basic, item.allowance, item.deduction,
        item.basic + item.allowance - item.deduction].join(",")
    );

    const csv = [header, ...rows].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `payroll-${month}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage salaries, allowances and employee deductions.</p>
        </div>
        <button className="primary-btn" onClick={downloadCSV}>
          <Download size={18} /> Export Payroll
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <Wallet size={22} />
          <p>Total Monthly Payroll</p>
          <h2>Rs. {total.toLocaleString("en-IN")}</h2>
        </div>
        <div className="stat-card">
          <p>Total Employees</p>
          <h2>{payroll.length}</h2>
        </div>
        <div className="stat-card">
          <p>Average Net Salary</p>
          <h2>Rs. {Math.round(total / payroll.length).toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <section className="content-card">
        <div className="toolbar">
          <h2>Salary Records</h2>
          <div className="toolbar-controls">
            <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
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
                <th>Basic Salary</th>
                <th>Allowance</th>
                <th>Deduction</th>
                <th>Net Salary</th>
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
                  <td><strong>Rs. {(item.basic + item.allowance - item.deduction).toLocaleString("en-IN")}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

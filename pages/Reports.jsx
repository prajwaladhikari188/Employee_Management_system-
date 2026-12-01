
import React from "react";
import { Download, FileText, Users, CalendarDays, Wallet } from "lucide-react";

const reports = [
  { title: "Employee Report", description: "Complete employee information and records.", icon: Users },
  { title: "Attendance Report", description: "Daily and monthly attendance summary.", icon: CalendarDays },
  { title: "Payroll Report", description: "Employee salary and payment summary.", icon: Wallet },
  { title: "Leave Report", description: "Employee leave history and approvals.", icon: FileText },
];

export default function Reports() {
  const downloadReport = (title) => {
    const csv = `Report,Generated Date\n${title},${new Date().toLocaleDateString()}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replaceAll(" ", "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Generate and export organization reports.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><p>Employee Records</p><h2>248</h2></div>
        <div className="stat-card"><p>Attendance Rate</p><h2>94%</h2></div>
        <div className="stat-card"><p>Departments</p><h2>12</h2></div>
      </div>

      <div className="report-grid">
        {reports.map((report) => {
          const Icon = report.icon;

          return (
            <div className="content-card report-card" key={report.title}>
              <div className="stat-icon"><Icon size={25} /></div>
              <h2>{report.title}</h2>
              <p>{report.description}</p>
              <button className="secondary-btn" onClick={() => downloadReport(report.title)}>
                <Download size={17} /> Export CSV
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

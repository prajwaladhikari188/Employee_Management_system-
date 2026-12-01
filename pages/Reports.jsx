import { Download, FileText, Users, CalendarDays, Wallet } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useEmployees } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";

const reports = [
  {
    title: "Employee Directory Report",
    description: "Complete employee roster, departments, positions, and statuses.",
    icon: Users,
    key: "employees",
  },
  {
    title: "Attendance Summary Report",
    description: "Daily and weekly employee attendance tracking logs.",
    icon: CalendarDays,
    key: "attendance",
  },
  {
    title: "Payroll Distribution Report",
    description: "Employee compensation and departmental salary breakdown.",
    icon: Wallet,
    key: "payroll",
  },
  {
    title: "Leave & Absence Report",
    description: "Leave requests, approvals, and balance utilization.",
    icon: FileText,
    key: "leave",
  },
];

export default function Reports() {
  const { employees, totalEmployees, activeEmployees } = useEmployees();
  const { showToast } = useToast();

  const deptChartData = Object.values(
    employees.reduce((acc, emp) => {
      const dept = emp.department || "Other";
      if (!acc[dept]) acc[dept] = { department: dept, headcount: 0, payroll: 0 };
      acc[dept].headcount += 1;
      acc[dept].payroll += Math.round((Number(emp.salary) || 0) / 1000);
      return acc;
    }, {})
  );

  const downloadReport = (report) => {
    let csv;
    if (report.key === "employees" || report.key === "payroll") {
      const header = "EmployeeID,Name,Email,Department,Position,Status,Salary";
      const rows = employees.map((e) =>
        [
          e.employeeId || e.id,
          `"${e.name || ""}"`,
          e.email || "",
          e.department || "",
          `"${e.position || ""}"`,
          e.status || "Active",
          Number(e.salary) || 0,
        ].join(",")
      );
      csv = [header, ...rows].join("\n");
    } else {
      csv = `Report,Generated Date,Total Employees\n"${report.title}",${new Date().toLocaleDateString()},${totalEmployees}`;
    }

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${report.title.toLowerCase().replace(/\s+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`${report.title} downloaded.`, "success");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Reports &amp; Analytics</h1>
          <p>Generate, inspect, and export enterprise HR analytics reports.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Employee Records</p>
          <h2>{totalEmployees}</h2>
        </div>
        <div className="stat-card">
          <p>Active Workforce</p>
          <h2>
            {totalEmployees
              ? `${Math.round((activeEmployees / totalEmployees) * 100)}%`
              : "0%"}
          </h2>
        </div>
        <div className="stat-card">
          <p>Departments Tracked</p>
          <h2>{deptChartData.length}</h2>
        </div>
      </div>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Department Headcount &amp; Payroll (in k NPR)</h2>
            <p>Live metrics derived from the active employee directory</p>
          </div>
        </div>

        <div className="chart-container" style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptChartData} margin={{ top: 10, right: 16, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="department" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="payroll" name="Payroll (k NPR)" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
              <Bar dataKey="headcount" name="Headcount" fill="#0f172a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="report-grid">
        {reports.map((report) => {
          const Icon = report.icon;

          return (
            <div className="content-card report-card" key={report.title}>
              <div className="stat-icon">
                <Icon size={23} />
              </div>
              <h2>{report.title}</h2>
              <p>{report.description}</p>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => downloadReport(report)}
              >
                <Download size={17} /> Export CSV
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserMinus,
  Wallet,
  TrendingUp,
  Clock,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
import { useEmployees } from "../../context/EmployeeContext";
import AttendanceChart from "../../dashboard/AttendanceChart";
import RecentActivities from "../../dashboard/RecentActivities";

export default function Dashboard() {
  const {
    employees,
    totalEmployees,
    activeEmployees,
    onLeaveEmployees,
  } = useEmployees();

  const totalPayroll = employees.reduce(
    (sum, emp) => sum + (Number(emp.salary) || 0),
    0
  );

  const stats = [
    {
      title: "Total Employees",
      value: String(totalEmployees),
      change: "+12%",
      icon: Users,
    },
    {
      title: "Active / Present",
      value: String(activeEmployees),
      change: "+8%",
      icon: UserCheck,
    },
    {
      title: "On Leave",
      value: String(onLeaveEmployees),
      change: "-3%",
      icon: UserMinus,
    },
    {
      title: "Monthly Payroll",
      value: `Rs. ${totalPayroll.toLocaleString("en-IN")}`,
      change: "+5%",
      icon: Wallet,
    },
  ];

  const recentEmployees = employees.slice(0, 5);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here&apos;s what&apos;s happening in your organization.</p>
        </div>
        <span className="date-label">
          <CalendarDays size={17} /> {new Date().toLocaleDateString()}
        </span>
      </div>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="stat-card" key={item.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={23} />
                </div>
                <span className="stat-change">{item.change}</span>
              </div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <AttendanceChart />
        <RecentActivities />
      </div>

      <div className="dashboard-grid">
        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Recent Employees</h2>
              <p>Latest employee records</p>
            </div>
            <Link to="/employees" className="section-link">
              View All <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <Link to={`/employees/${emp.id}`} className="table-emp-link">
                        <strong>{emp.name}</strong>
                        <small>{emp.position}</small>
                      </Link>
                    </td>
                    <td>{emp.department}</td>
                    <td>
                      <span
                        className={`status ${
                          emp.status === "Active"
                            ? "active"
                            : emp.status === "On Leave"
                            ? "pending"
                            : "danger"
                        }`}
                      >
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Quick Overview</h2>
              <p>Organization summary</p>
            </div>
            <TrendingUp size={21} />
          </div>

          <div className="overview-item">
            <Users size={20} />
            <div>
              <strong>
                {new Set(employees.map((e) => e.department).filter(Boolean)).size} Active Departments
              </strong>
              <small>Across the organization</small>
            </div>
          </div>

          <div className="overview-item">
            <Clock size={20} />
            <div>
              <strong>
                {totalEmployees > 0
                  ? Math.round((activeEmployees / totalEmployees) * 100)
                  : 0}
                % Active Rate
              </strong>
              <small>Current workforce availability</small>
            </div>
          </div>

          <div className="overview-item">
            <CalendarDays size={20} />
            <div>
              <strong>{onLeaveEmployees} On Leave</strong>
              <small>Scheduled employee leaves</small>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

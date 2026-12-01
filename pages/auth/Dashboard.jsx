import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  UserPlus,
  Building2,
  Wallet,
  TrendingUp,
  Clock,
  CalendarDays,
  ArrowUpRight,
  ClipboardCheck,
} from "lucide-react";
import { useEmployees } from "../../context/EmployeeContext";
import { loadDepartments } from "../../utils/departmentsData";
import AttendanceChart from "../../dashboard/AttendanceChart";
import PerformanceChart from "../../dashboard/PerformanceChart";
import RecentActivities from "../../dashboard/RecentActivities";
import UpcomingEvents from "../../dashboard/UpcomingEvents";

export default function Dashboard() {
  const {
    employees,
    totalEmployees,
    activeEmployees,
    inactiveEmployees,
    onLeaveEmployees,
  } = useEmployees();

  const totalPayroll = employees.reduce(
    (sum, emp) => sum + (Number(emp.salary) || 0),
    0
  );

  const departmentCounts = employees.reduce((acc, emp) => {
    const dept = emp.department || "General";
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const totalDepartments = loadDepartments().filter(
    (d) => (d.status || "Active") === "Active"
  ).length;

  let pendingLeavesCount = 1;
  try {
    const savedLeaves = JSON.parse(
      localStorage.getItem("ems_leave_requests") || "null"
    );
    if (Array.isArray(savedLeaves)) {
      pendingLeavesCount = savedLeaves.filter(
        (r) => r.status === "Pending"
      ).length;
    }
  } catch {
    pendingLeavesCount = 1;
  }

  const pendingTasks = [
    {
      id: 1,
      title: `Review ${pendingLeavesCount} pending leave request${
        pendingLeavesCount === 1 ? "" : "s"
      }`,
      to: "/leave-management",
      tag: "Leave",
    },
    {
      id: 2,
      title: "Verify monthly payroll deductions",
      to: "/payroll",
      tag: "Payroll",
    },
    {
      id: 3,
      title: "Complete Q4 performance appraisals",
      to: "/performance",
      tag: "Performance",
    },
  ];

  // Employees hired in 2026 or within the last 90 days
  const now = new Date();
  const newEmployees = employees.filter((emp) => {
    const refDate = new Date(emp.joiningDate || emp.createdAt || 0);
    const diffDays = (now - refDate) / (1000 * 60 * 60 * 24);
    return (
      (!Number.isNaN(diffDays) && diffDays <= 90) ||
      String(emp.joiningDate || "").startsWith("2026")
    );
  }).length;

  const stats = [
    {
      title: "Total Employees",
      value: String(totalEmployees),
      change: "+12%",
      tone: "blue",
      icon: Users,
    },
    {
      title: "Active Employees",
      value: String(activeEmployees),
      change: `${totalEmployees ? Math.round((activeEmployees / totalEmployees) * 100) : 0}%`,
      tone: "green",
      icon: UserCheck,
    },
    {
      title: "Inactive Employees",
      value: String(inactiveEmployees),
      change: `${onLeaveEmployees} on leave`,
      tone: "red",
      icon: UserX,
    },
    {
      title: "New Employees",
      value: String(newEmployees),
      change: "2026 Hires",
      tone: "info",
      icon: UserPlus,
    },
    {
      title: "Total Departments",
      value: String(totalDepartments),
      change: "Active units",
      tone: "amber",
      icon: Building2,
    },
    {
      title: "Monthly Payroll",
      value: `Rs. ${totalPayroll.toLocaleString("en-IN")}`,
      change: "+5% MoM",
      tone: "navy",
      icon: Wallet,
    },
  ];

  const recentEmployees = employees.slice(0, 5);
  const departmentBreakdown = Object.entries(departmentCounts).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Executive HR Dashboard</h1>
          <p>
            Workforce overview, attendance analytics, payroll summary, and
            upcoming milestones.
          </p>
        </div>

        <div className="page-header-actions">
          <span className="date-label">
            <CalendarDays size={16} />{" "}
            {new Date().toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
          <Link to="/employees/add" className="primary-btn">
            <UserPlus size={16} /> Add Employee
          </Link>
        </div>
      </div>

      {/* 6 Enterprise KPI Cards */}
      <div className="stats-grid dashboard-kpi-grid">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className={`stat-card stat-tone-${item.tone}`} key={item.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={21} />
                </div>
                <span className="stat-change">{item.change}</span>
              </div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          );
        })}
      </div>

      {/* Charts Row: Attendance Overview + Performance Analytics */}
      <div className="dashboard-grid">
        <AttendanceChart />
        <PerformanceChart />
      </div>

      {/* Operations Row: Employee Statistics + Upcoming Events + Recent Activities */}
      <div className="dashboard-grid">
        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Employee Statistics</h2>
              <p>Department headcount distribution &amp; availability</p>
            </div>
            <TrendingUp size={20} className="text-primary" />
          </div>

          <div className="dept-bars-list">
            {departmentBreakdown.map(([dept, count]) => {
              const pct = totalEmployees
                ? Math.round((count / totalEmployees) * 100)
                : 0;
              return (
                <div className="dept-bar-row" key={dept}>
                  <div className="dept-bar-meta">
                    <span>{dept}</span>
                    <strong>
                      {count} ({pct}%)
                    </strong>
                  </div>
                  <div className="dept-bar-track">
                    <div
                      className="dept-bar-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="overview-metrics-row">
            <div className="overview-item">
              <Clock size={18} />
              <div>
                <strong>
                  {totalEmployees > 0
                    ? Math.round((activeEmployees / totalEmployees) * 100)
                    : 0}
                  % Active Rate
                </strong>
                <small>Workforce availability</small>
              </div>
            </div>

            <div className="overview-item">
              <CalendarDays size={18} />
              <div>
                <strong>{onLeaveEmployees} On Leave</strong>
                <small>Scheduled absences</small>
              </div>
            </div>

            <div className="overview-item">
              <ClipboardCheck size={18} />
              <div>
                <strong>{pendingTasks.length} Pending Tasks</strong>
                <small>Leave, payroll &amp; reviews</small>
              </div>
            </div>
          </div>

          <div className="pending-tasks-mini">
            {pendingTasks.map((task) => (
              <Link to={task.to} className="pending-task-row" key={task.id}>
                <span>{task.title}</span>
                <span className="emp-id-chip">{task.tag}</span>
              </Link>
            ))}
          </div>
        </section>

        <UpcomingEvents />
      </div>

      {/* Bottom Row: Recent Employees + Recent Activities */}
      <div className="dashboard-grid">
        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Recent Employees</h2>
              <p>Latest onboarded and active staff</p>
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
                        <small>
                          {emp.employeeId} • {emp.position}
                        </small>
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

        <RecentActivities />
      </div>
    </div>
  );
}

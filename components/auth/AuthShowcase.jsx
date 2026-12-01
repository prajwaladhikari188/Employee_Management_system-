import { ShieldCheck, CheckCircle2 } from "lucide-react";

const monthlyMetrics = [
  { month: "Jan", value: 48 },
  { month: "Feb", value: 66 },
  { month: "Mar", value: 72 },
  { month: "Apr", value: 54 },
  { month: "May", value: 50 },
  { month: "Jun", value: 60 },
  { month: "Jul", value: 64 },
  { month: "Aug", value: 62 },
  { month: "Sep", value: 68 },
  { month: "Oct", value: 84 },
  { month: "Nov", value: 78 },
  { month: "Dec", value: 92 },
];

export default function AuthShowcase() {
  return (
    <section className="login-visual" aria-label="EMPLOYEEPRO platform overview">
      <div className="login-visual-inner">
        <div className="visual-header-copy">
          <h1>Welcome back!</h1>
          <p className="visual-subtitle">Please sign into your account</p>
          <p className="visual-desc">
            Streamline workforce attendance, leave approvals, payroll, and
            executive HR analytics from one unified command center.
          </p>
        </div>

        {/* White Analytics Preview Card + Floating Donut Card */}
        <div className="visual-stage" aria-hidden="true">
          <div className="showcase-report-card">
            <div className="report-card-header">
              <strong>Workforce Overview</strong>
              <div className="report-legend">
                <span>
                  <i className="legend-dot dot-navy" /> Attendance
                </span>
                <span>
                  <i className="legend-dot dot-muted" /> Capacity
                </span>
              </div>
            </div>

            <div className="mini-bar-chart">
              {monthlyMetrics.map((item) => (
                <div className="mini-bar-col" key={item.month}>
                  <div className="mini-bar-track">
                    <span
                      className="mini-bar-fill"
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <small>{item.month}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="showcase-donut-card">
            <span className="donut-card-title">Total Employees</span>
            <div className="donut-ring-wrap">
              <svg viewBox="0 0 80 80" className="donut-svg">
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="9"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="9"
                  strokeDasharray="118 188.5"
                  strokeLinecap="round"
                  transform="rotate(-90 40 40)"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="9"
                  strokeDasharray="36 188.5"
                  strokeDashoffset="-124"
                  strokeLinecap="round"
                  transform="rotate(-90 40 40)"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="9"
                  strokeDasharray="20 188.5"
                  strokeDashoffset="-164"
                  strokeLinecap="round"
                  transform="rotate(-90 40 40)"
                />
              </svg>
              <div className="donut-center-text">
                <strong>248+</strong>
                <small>94% Active</small>
              </div>
            </div>
            <div className="donut-mini-legend">
              <span>
                <i className="legend-dot dot-green" /> Active
              </span>
              <span>
                <i className="legend-dot dot-blue" /> Hybrid
              </span>
              <span>
                <i className="legend-dot dot-amber" /> Leave
              </span>
            </div>
          </div>
        </div>

        <div className="visual-dots" aria-hidden="true">
          <span className="dot-pill" />
          <span className="dot-circle" />
          <span className="dot-circle" />
        </div>

        <div className="visual-trust">
          <span>
            <ShieldCheck size={15} /> Protected Admin Routes
          </span>
          <span>
            <CheckCircle2 size={15} /> Role-Based Access Control
          </span>
        </div>
      </div>
    </section>
  );
}

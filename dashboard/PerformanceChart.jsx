import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./AttendanceChart.css";

const performanceTrend = [
  { quarter: "Q1", score: 82, goals: 78 },
  { quarter: "Q2", score: 86, goals: 83 },
  { quarter: "Q3", score: 89, goals: 87 },
  { quarter: "Q4", score: 93, goals: 91 },
];

export default function PerformanceChart() {
  return (
    <div className="attendance-chart">
      <div className="chart-header">
        <div>
          <h3>Employee Performance Analytics</h3>
          <p>Quarterly performance score &amp; OKR completion (%)</p>
        </div>

        <span className="chart-badge">FY 2026</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={performanceTrend}
            margin={{ top: 15, right: 12, left: -20, bottom: 5 }}
          >
            <defs>
              <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="quarter" axisLine={false} tickLine={false} />
            <YAxis domain={[60, 100]} axisLine={false} tickLine={false} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="score"
              name="Avg Performance (%)"
              stroke="#1d4ed8"
              strokeWidth={2.5}
              fill="url(#perfFill)"
            />
            <Area
              type="monotone"
              dataKey="goals"
              name="Goal Completion (%)"
              stroke="#0f172a"
              strokeWidth={2}
              fill="transparent"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

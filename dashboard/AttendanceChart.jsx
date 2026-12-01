import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./AttendanceChart.css";

const attendanceData = [
  { day: "Mon", present: 88, absent: 12 },
  { day: "Tue", present: 92, absent: 8 },
  { day: "Wed", present: 84, absent: 16 },
  { day: "Thu", present: 94, absent: 6 },
  { day: "Fri", present: 90, absent: 10 },
  { day: "Sat", present: 76, absent: 24 },
  { day: "Sun", present: 95, absent: 5 },
];

export default function AttendanceChart() {
  return (
    <div className="attendance-chart">
      <div className="chart-header">
        <div>
          <h3>Attendance Overview</h3>
          <p>Weekly employee attendance percentage</p>
        </div>

        <span className="chart-badge">This Week</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={attendanceData}
            margin={{ top: 15, right: 10, left: -20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />

            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
            <Tooltip />

            <Bar
              dataKey="present"
              name="Present (%)"
              fill="#1d4ed8"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="absent"
              name="Absent (%)"
              fill="#cbd5e1"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

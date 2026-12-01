
import React from "react";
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
  { day: "Mon", present: 85, absent: 15 },
  { day: "Tue", present: 90, absent: 10 },
  { day: "Wed", present: 78, absent: 22 },
  { day: "Thu", present: 92, absent: 8 },
  { day: "Fri", present: 88, absent: 12 },
  { day: "Sat", present: 70, absent: 30 },
  { day: "Sun", present: 95, absent: 5 },
];

export default function AttendanceChart() {
  return (
    <div className="attendance-chart">
      <div className="chart-header">
        <div>
          <h3>Attendance Overview</h3>
          <p>Weekly employee attendance statistics</p>
        </div>

        <span className="chart-badge">This Week</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={attendanceData}
            margin={{ top: 15, right: 10, left: -20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Bar
              dataKey="present"
              name="Present"
              fill="#4f46e5"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="absent"
              name="Absent"
              fill="#f87171"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

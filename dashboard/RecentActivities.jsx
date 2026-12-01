
import React from "react";
import "./RecentActivities.css";

const activities = [
  {
    id: 1,
    name: "John Smith",
    action: "joined the company",
    category: "New Employee",
    time: "10 minutes ago",
    icon: "👤",
    color: "blue",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    action: "marked attendance",
    category: "Attendance",
    time: "30 minutes ago",
    icon: "✓",
    color: "green",
  },
  {
    id: 3,
    name: "Michael Brown",
    action: "requested annual leave",
    category: "Leave Request",
    time: "1 hour ago",
    icon: "📅",
    color: "orange",
  },
  {
    id: 4,
    name: "Emily Davis",
    action: "updated employee profile",
    category: "Profile Update",
    time: "2 hours ago",
    icon: "✎",
    color: "purple",
  },
  {
    id: 5,
    name: "David Wilson",
    action: "completed a work shift",
    category: "Attendance",
    time: "3 hours ago",
    icon: "✓",
    color: "green",
  },
];

export default function RecentActivities() {
  return (
    <div className="recent-activities">
      <div className="activities-header">
        <div>
          <h3>Recent Activities</h3>
          <p>Latest updates from your employees</p>
        </div>

        <button className="view-all-btn" type="button">
          View All
        </button>
      </div>

      <div className="activities-list">
        {activities.map((activity) => (
          <div className="activity-item" key={activity.id}>
            <div className={`activity-icon ${activity.color}`}>
              {activity.icon}
            </div>

            <div className="activity-details">
              <p>
                <strong>{activity.name}</strong>{" "}
                {activity.action}
              </p>

              <span>{activity.category}</span>
            </div>

            <div className="activity-time">
              {activity.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

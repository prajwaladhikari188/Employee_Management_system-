import { useState } from "react";
import "./RecentActivities.css";

const activities = [
  {
    id: 1,
    name: "Bikash Gurung",
    action: "completed onboarding checklist",
    category: "Onboarding",
    time: "10 minutes ago",
    icon: "👤",
    color: "blue",
  },
  {
    id: 2,
    name: "Sita Thapa",
    action: "approved Q4 performance templates",
    category: "Performance",
    time: "35 minutes ago",
    icon: "✓",
    color: "green",
  },
  {
    id: 3,
    name: "Aarav Sharma",
    action: "submitted an annual leave request",
    category: "Leave Request",
    time: "1 hour ago",
    icon: "📅",
    color: "orange",
  },
  {
    id: 4,
    name: "Priya Karki",
    action: "updated employee profile details",
    category: "Profile Update",
    time: "2 hours ago",
    icon: "✎",
    color: "purple",
  },
  {
    id: 5,
    name: "Finance Team",
    action: "prepared monthly payroll batch",
    category: "Payroll",
    time: "4 hours ago",
    icon: "💼",
    color: "blue",
  },
  {
    id: 6,
    name: "Kiran Magar",
    action: "joined Operations department",
    category: "New Hire",
    time: "Yesterday",
    icon: "★",
    color: "green",
  },
];

export default function RecentActivities() {
  const [showAll, setShowAll] = useState(false);
  const visibleActivities = showAll ? activities : activities.slice(0, 4);

  return (
    <div className="recent-activities">
      <div className="activities-header">
        <div>
          <h3>Recent Activities</h3>
          <p>Latest operational updates across your organization</p>
        </div>

        <button
          className="view-all-btn"
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? "Show Less" : "View All"}
        </button>
      </div>

      <div className="activities-list">
        {visibleActivities.map((activity) => (
          <div className="activity-item" key={activity.id}>
            <div className={`activity-icon ${activity.color}`}>
              {activity.icon}
            </div>

            <div className="activity-details">
              <p>
                <strong>{activity.name}</strong> {activity.action}
              </p>
              <span>{activity.category}</span>
            </div>

            <div className="activity-time">{activity.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

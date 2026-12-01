 
import React from "react";
import "./StatCard.css";

export default function StatCard({
  title,
  value,
  icon,
  color = "blue",
  percentage,
  description,
}) {
  return (
    <div className={`stat-card stat-${color}`}>
      <div className="stat-card-top">
        <div className="stat-info">
          <p className="stat-title">{title}</p>
          <h2 className="stat-value">{value}</h2>
        </div>

        <div className="stat-icon">
          {icon}
        </div>
      </div>

      <div className="stat-card-bottom">
        {percentage && (
          <span className="stat-percentage">
            {percentage}
          </span>
        )}

        <span className="stat-description">
          {description}
        </span>
      </div>
    </div>
  );
}

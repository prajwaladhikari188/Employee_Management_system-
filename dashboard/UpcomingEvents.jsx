import { Link } from "react-router-dom";
import { CalendarDays, ArrowUpRight } from "lucide-react";

const upcomingEvents = [
  {
    id: 1,
    day: "05",
    month: "DEC",
    title: "Q4 Performance Appraisal Kickoff",
    meta: "All Departments • 10:00 AM",
    tag: "Performance",
    to: "/performance",
  },
  {
    id: 2,
    day: "10",
    month: "DEC",
    title: "Monthly Payroll Processing Cutoff",
    meta: "Finance & HR • 04:00 PM",
    tag: "Payroll",
    to: "/payroll",
  },
  {
    id: 3,
    day: "14",
    month: "DEC",
    title: "Engineering Technical Panel Interviews",
    meta: "3 Shortlisted Candidates",
    tag: "Recruitment",
    to: "/recruitment",
  },
  {
    id: 4,
    day: "20",
    month: "DEC",
    title: "New Employee Orientation Session",
    meta: "Conference Hall A • 09:30 AM",
    tag: "Onboarding",
    to: "/employees",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h2>Upcoming Events</h2>
          <p>Scheduled HR milestones and meetings</p>
        </div>
        <CalendarDays size={20} className="text-primary" />
      </div>

      <div className="upcoming-events-list">
        {upcomingEvents.map((event) => (
          <Link to={event.to} className="upcoming-event-item" key={event.id}>
            <div className="event-date-box">
              <strong>{event.day}</strong>
              <span>{event.month}</span>
            </div>

            <div className="event-info">
              <strong>{event.title}</strong>
              <small>{event.meta}</small>
            </div>

            <span className="event-tag">
              {event.tag} <ArrowUpRight size={13} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

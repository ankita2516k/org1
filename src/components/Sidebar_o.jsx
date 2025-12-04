import { Link } from "react-router-dom";
import "./Sidebar_o.css";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">digiEvent</h2>

      <ul className="sidebar-menu">

        <li><Link to="/_o">Dashboard Home</Link></li>

        <li><Link to="/create-event_o">Create New Event</Link></li>

        <li><Link to="/event-status_o">Event Status</Link></li>

        <li><Link to="/registered-students_o">Registered Students</Link></li>

        {/* FIXED THIS LINE */}
        <li><Link to="/attendance-management_o">Attendance Management</Link></li>

        <li><Link to="/highlights-upload_o">Highlights Upload</Link></li>

        <li><Link to="/feedback_o">Feedback & Ratings</Link></li>

      </ul>
    </div>
  );
}

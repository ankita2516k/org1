import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">digiEvent</h2>

      <ul className="sidebar-menu">

        <li><Link to="/">Dashboard Home</Link></li>

        <li><Link to="/create-event">Create New Event</Link></li>

        <li><Link to="/event-status">Event Status</Link></li>

        <li><Link to="/registered-students">Registered Students</Link></li>

        {/* FIXED THIS LINE */}
        <li><Link to="/attendance-management">Attendance Management</Link></li>

        <li><Link to="/highlights-upload">Highlights Upload</Link></li>

        <li><Link to="/feedback">Feedback & Ratings</Link></li>

        <li><Link to="/notifications">Notifications</Link></li>

      </ul>
    </div>
  );
}

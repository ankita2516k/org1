import { Link } from "react-router-dom";
import {
  FaHome,
  FaPlusCircle,
  FaTasks,
  FaUsers,
  FaClipboardList,
  FaImages,
  FaStar,
} from "react-icons/fa";
import "./Sidebar_o.css";

export default function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Organizer sidebar">

      <button className="sidebar-close" aria-label="Close sidebar" onClick={() => { document.body.classList.remove('sidebar-open'); window.dispatchEvent(new Event('sidebar:closed')); }}>
        ×
      </button>

      <div className="sidebar-brand">
        <h2 className="logo">digiEvent</h2>
      </div>

      <ul className="sidebar-menu">
        <li>
          <Link to="/_o">
            <FaHome className="side-icon" />
            <span>Dashboard Home</span>
          </Link>
        </li>

        <li>
          <Link to="/create-event_o">
            <FaPlusCircle className="side-icon" />
            <span>Create New Event</span>
          </Link>
        </li>

        <li>
          <Link to="/event-status_o">
            <FaTasks className="side-icon" />
            <span>Event Status</span>
          </Link>
        </li>

        <li>
          <Link to="/registered-students_o">
            <FaUsers className="side-icon" />
            <span>Registered Students</span>
          </Link>
        </li>

        <li>
          <Link to="/attendance-management_o">
            <FaClipboardList className="side-icon" />
            <span>Attendance Management</span>
          </Link>
        </li>

        <li>
          <Link to="/highlights-upload_o">
            <FaImages className="side-icon" />
            <span>Highlights Upload</span>
          </Link>
        </li>

        <li>
          <Link to="/feedback_o">
            <FaStar className="side-icon" />
            <span>Feedback & Ratings</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

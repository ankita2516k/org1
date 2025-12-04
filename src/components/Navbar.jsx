import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">

      <div className="nav-left"></div>

      <div className="nav-right">

        {/* Bell Icon - Opens Notifications */}
        <Link to="/notifications" className="nav-bell">
          🔔
        </Link>

        {/* Profile Image */}
        <img
          src="/user.png"
          className="profile-img"
          alt="Profile"
        />
      </div>
    </div>
  );
}

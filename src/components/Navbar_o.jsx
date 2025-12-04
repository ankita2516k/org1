import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./Navbar_o.css";

export default function Navbar() {

  const storedImage = localStorage.getItem("organizerProfileImage");

  return (
    <div className="navbar">

      <div className="nav-left"></div>

      <div className="nav-right">

        <Link to="/notifications_o" className="nav-bell">
          🔔
        </Link>

        <Link to="/organizer-profile_o">
          {storedImage ? (
            <img src={storedImage} className="navbar-profile-img" />
          ) : (
            <FaUserCircle className="profile-icon" />
          )}
        </Link>

      </div>
    </div>
  );
}

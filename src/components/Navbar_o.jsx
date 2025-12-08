import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useState, useEffect } from "react";
import "./Navbar_o.css";

export default function Navbar() {

  const storedImage = localStorage.getItem("organizerProfileImage");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // sync body class to open state
    if (isOpen) document.body.classList.add("sidebar-open");
    else document.body.classList.remove("sidebar-open");

    const onExternalClose = () => setIsOpen(false);
    window.addEventListener("sidebar:closed", onExternalClose);
    return () => window.removeEventListener("sidebar:closed", onExternalClose);
  }, [isOpen]);

  const toggleSidebar = () => setIsOpen(v => !v);
  const closeSidebar = () => setIsOpen(false);

  return (
    <div className="navbar">

      <div className="nav-left">
        <button
          className={`nav-toggle ${isOpen ? "open" : ""}`}
          aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={isOpen}
          onClick={toggleSidebar}
        >
          <span className="hamburger" />
        </button>
      </div>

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

      {isOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar} aria-hidden="true" />
      )}
    </div>
  );
}

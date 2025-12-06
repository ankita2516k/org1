import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./OrganizerProfile_o.css";

export default function OrganizerProfile() {
  const navigate = useNavigate();

  // Load stored image if exists
  const storedImage = localStorage.getItem("organizerProfileImage");

  const [profileImg, setProfileImg] = useState(storedImage || null);

  const organizer = {
    name: "Eleanor Vance",
    email: "eleanor.vance@example.com",
    totalEvents: 45,
    upcomingEvents: 7,
    completedEvents: 38,
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imgURL = URL.createObjectURL(file);

    setProfileImg(imgURL);
    localStorage.setItem("organizerProfileImage", imgURL);
  };

  // Remove image
  const handleRemoveImage = () => {
    setProfileImg(null);
    localStorage.removeItem("organizerProfileImage");
  };

  // Logout
  const handleLogout = () => navigate("/login");
      // when a card is clicked, go to details page with ?filter=
  const handleViewStats = (type) => {
    // type: "total" | "upcoming" | "completed"
    navigate(`/organizer-events?filter=${type}`);
  };



  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content organizer-profile-page">

        <h2 className="profile-title">Organizer Profile</h2>

        <div className="profile-grid">

          {/* Profile Card */}
          <div className="profile-card card">

            {/* SHOW UPLOADED IMAGE OR DEFAULT ICON */}
            {profileImg ? (
              <img src={profileImg} className="profile-img" alt="Organizer" />
            ) : (
              <div className="default-profile-icon">👤</div>
            )}

            <h3 className="profile-name">{organizer.name}</h3>
            <p className="profile-email">{organizer.email}</p>

            {/* Upload + Remove Buttons */}
            <div className="profile-btn-row">
              <button
                className="upload-btn"
                onClick={() => document.getElementById("profileImgInput").click()}
              >
                Upload Image
              </button>

              {profileImg && (
                <button className="remove-btn" onClick={handleRemoveImage}>
                  Remove Image
                </button>
              )}

              <input
                id="profileImgInput"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
            </div>

          </div>

                          {/* Stats */}
        <div
          className="stats-card card stats-card-clickable"
          onClick={() => handleViewStats("total")}
        >
          <h3 className="stats-number">{organizer.totalEvents}</h3>
          <p className="stats-label">Total Events Organized</p>
          <p className="stats-sub">
            Events managed successfully since joining
          </p>
        </div>

        <div
          className="stats-card card stats-card-clickable"
          onClick={() => handleViewStats("upcoming")}
        >
          <h3 className="stats-number">{organizer.upcomingEvents}</h3>
          <p className="stats-label">Upcoming Events</p>
          <p className="stats-sub">Events scheduled for the next quarter</p>
        </div>

        <div
          className="stats-card card stats-card-clickable"
          onClick={() => handleViewStats("completed")}
        >
          <h3 className="stats-number">{organizer.completedEvents}</h3>
          <p className="stats-label">Completed Events</p>
          <p className="stats-sub">
            Events that have concluded successfully
          </p>
        </div>



        </div>

        {/* Logout */}
        <div className="logout-card card">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

      </div>
    </>
  );
}

import React, { useState, useMemo } from "react";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./EventStatus_o.css";

const SAMPLE_EVENTS = [
  { id: 1, title: "Student Startup Pitch Day", date: "2025-01-20", status: "pending" },
  { id: 2, title: "Annual Tech Symposium", date: "2025-02-10", status: "approved" },
  { id: 3, title: "Inter-College Sports Meet", date: "2025-03-12", status: "completed" },
  { id: 4, title: "Cultural Evening", date: "2025-04-05", status: "pending" },
  { id: 5, title: "Research Seminar", date: "2025-04-25", status: "approved" },
  { id: 6, title: "Alumni Networking", date: "2025-05-10", status: "completed" }
];

export default function EventStatus() {
  const [activeTab, setActiveTab] = useState("pending");

  const counts = {
    pending: SAMPLE_EVENTS.filter(e => e.status === "pending").length,
    approved: SAMPLE_EVENTS.filter(e => e.status === "approved").length,
    completed: SAMPLE_EVENTS.filter(e => e.status === "completed").length,
  };

  const filteredEvents = useMemo(() => {
    return SAMPLE_EVENTS.filter(e => e.status === activeTab);
  }, [activeTab]);

  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content event-status-page">
        <h2 className="title-main">Event Status</h2>

        {/* TABS */}
        <div className="status-tabs card">
          <button
            className={`tab ${activeTab === "pending" ? "active" : ""}`}
            onClick={() => setActiveTab("pending")}
          >
            Pending Events <span className="tab-count">{counts.pending}</span>
          </button>

          <button
            className={`tab ${activeTab === "approved" ? "active" : ""}`}
            onClick={() => setActiveTab("approved")}
          >
            Approved Requests <span className="tab-count">{counts.approved}</span>
          </button>

          <button
            className={`tab ${activeTab === "completed" ? "active" : ""}`}
            onClick={() => setActiveTab("completed")}
          >
            Completed Events <span className="tab-count">{counts.completed}</span>
          </button>
        </div>

        {/* EVENT LIST */}
        <div className="event-cards">
          {filteredEvents.length === 0 ? (
            <div className="card empty-state">
              <p>No events found.</p>
            </div>
          ) : (
            filteredEvents.map(ev => (
              <div key={ev.id} className="event-card card">
                <h3>{ev.title}</h3>
                <p className="event-date">{new Date(ev.date).toLocaleDateString()}</p>
                <span className={`badge ${ev.status}`}>{ev.status}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

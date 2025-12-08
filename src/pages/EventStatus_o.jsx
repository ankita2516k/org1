import React, { useState, useMemo, useEffect } from "react";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./EventStatus_o.css";

export default function EventStatus() {
  const [activeTab, setActiveTab] = useState("pending");
  const [events, setEvents] = useState([]);

  // Load events from localStorage on mount
  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("events") || "[]");
    setEvents(storedEvents);
  }, []);

  const counts = {
    pending: events.filter(e => e.status === "pending").length,
    approved: events.filter(e => e.status === "approved").length,
    completed: events.filter(e => e.status === "completed").length,
  };

  const filteredEvents = useMemo(() => {
    return events.filter(e => e.status === activeTab);
  }, [events, activeTab]);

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
                <div className="event-header">
                  <h3>{ev.name}</h3>
                  {ev.category && <span className="event-category">{ev.category}</span>}
                </div>
                {ev.description && <p className="event-description">{ev.description}</p>}
                <p className="event-date">{new Date(ev.date).toLocaleDateString()} at {ev.time}</p>
                {ev.venue && <p className="event-venue">{ev.venue}</p>}
                <span className={`badge ${ev.status}`}>{ev.status}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

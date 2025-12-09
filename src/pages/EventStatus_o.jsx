import React, { useState, useMemo, useEffect } from "react";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./EventStatus_o.css";

export default function EventStatus() {
  const [activeTab, setActiveTab] = useState("pending");
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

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
    return events.filter(e => {
      // Filter by status (tab)
      if (e.status !== activeTab) return false;
      
      // Filter by category
      if (category !== "all" && e.category !== category) return false;
      
      // Filter by search term
      if (search) {
        const searchLower = search.toLowerCase();
        return e.name.toLowerCase().includes(searchLower) || 
               (e.description && e.description.toLowerCase().includes(searchLower));
      }
      
      return true;
    });
  }, [events, activeTab, search, category]);

  // Get unique categories from events - include both predefined and any from existing events
  const predefinedCategories = ["technical", "cultural", "sports", "academic", "social", "others"];
  const eventCategorySet = new Set(events.map(e => e.category).filter(Boolean));
  const allCategories = ["all", ...new Set([...predefinedCategories, ...eventCategorySet])];

  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content event-status-page">
        <h2 className="title-main">Event Status</h2>

        {/* FILTER PANEL */}
        <div className="filter-panel card">
          <input
            type="text"
            placeholder="Search event name or description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search events"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {allCategories.map(cat => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All categories" : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
          <button
            className="btn-outline"
            onClick={() => { setSearch(""); setCategory("all"); }}
            aria-label="Reset filters"
          >
            Reset
          </button>
        </div>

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

import React, { useState, useMemo } from "react";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./DashboardHome_o.css";

const SAMPLE_EVENTS = [
  { id: 1, title: "Annual Tech Fest", category: "technical", date: "2025-12-10", status: "approved" },
  { id: 2, title: "Cultural Gala Night", category: "cultural", date: "2026-01-15", status: "approved" },
  { id: 3, title: "Sports Day 2026", category: "sports", date: "2026-02-20", status: "approved" },
  { id: 4, title: "Alumni Meet & Greet", category: "others", date: "2025-12-20", status: "pending" },
  { id: 5, title: "Developer Meetup", category: "technical", date: "2026-01-30", status: "pending" },
  { id: 6, title: "Art & Culture Fair", category: "cultural", date: "2026-03-12", status: "rejected" },
  { id: 7, title: "Inter-College Robotics Challenge", category: "technical", date: "2025-12-18", status: "approved" },
  { id: 8, title: "Open Mic Night", category: "cultural", date: "2025-12-25", status: "approved" },
  { id: 9, title: "Annual Research Seminar", category: "academic", date: "2026-02-05", status: "pending" },
  { id: 10, title: "Summer Sports Trials", category: "sports", date: "2026-04-10", status: "pending" },
  { id: 11, title: "Career Fair 2026", category: "academic", date: "2026-03-01", status: "approved" },
  { id: 12, title: "Startup Pitch Day", category: "technical", date: "2026-05-08", status: "approved" }
];

// 🔥 NOW EACH ACTIVITY HAS A CATEGORY 🔥
const SAMPLE_ACTIVITIES = [
  { id: 1, category: "technical", text: "Tech Fest approved.", time: "2 hours ago" },
  { id: 2, category: "academic", text: "New Career Fair created.", time: "1 day ago" },
  { id: 3, category: "cultural", text: "Feedback received for Gala Night.", time: "3 days ago" },
  { id: 4, category: "academic", text: "Highlights uploaded for Graduation.", time: "1 week ago" },
  { id: 5, category: "sports", text: "Sports Day equipment booked.", time: "5 days ago" },
  { id: 6, category: "others", text: "Alumni Meet invitation sent.", time: "2 days ago" },
  { id: 7, category: "technical", text: "Developers Meetup updated schedule.", time: "4 hours ago" },
];

const CATEGORIES = [
  { key: "all", label: "All", color: "#9e9e9e" },
  { key: "academic", label: "Academic", color: "#3454d1" },
  { key: "cultural", label: "Cultural", color: "#e91e63" },
  { key: "sports", label: "Sports", color: "#4caf50" },
  { key: "technical", label: "Technical", color: "#2196f3" },
  { key: "others", label: "Others", color: "#9e9e9e" }
];

export default function DashboardHome() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const selectedColor = useMemo(() => {
    const c = CATEGORIES.find(x => x.key === selectedCategory);
    return c ? c.color : "#0b73d1";
  }, [selectedCategory]);

  // *** QUICK STATS ***
  const stats = useMemo(() => {
    const inCat = (ev) => selectedCategory === "all" || ev.category === selectedCategory;
    const filtered = SAMPLE_EVENTS.filter(inCat);
    return {
      totalCreated: filtered.length,
      approved: filtered.filter(e => e.status === "approved").length,
      pending: filtered.filter(e => e.status === "pending").length,
      rejected: filtered.filter(e => e.status === "rejected").length
    };
  }, [selectedCategory]);

  // *** UPCOMING EVENTS ***
  const upcomingEvents = useMemo(() => {
    const today = new Date().toISOString().slice(0,10);
    return SAMPLE_EVENTS
      .filter(e => (selectedCategory === "all" || e.category === selectedCategory) && e.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [selectedCategory]);

  // 🔥 *** RECENT ACTIVITIES FILTERED BY CATEGORY *** 🔥
  const recentActivities = useMemo(() => {
    return SAMPLE_ACTIVITIES.filter(a =>
      selectedCategory === "all" || a.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <>
      <Sidebar />
      <Navbar />

      <div
        className="page-content dashboard"
        style={{ ["--accent-color"]: selectedColor }}
      >
        <div className="card welcome-banner">
          <h1>Welcome, Event Organizer!</h1>
         

          <div className="category-controls">
            {CATEGORIES.map(cat => (
              <button
                key={cat.key}
                className={`category-pill ${selectedCategory === cat.key ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat.key)}
                style={ selectedCategory === cat.key ? { borderColor: cat.color } : {} }
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* QUICK STATS */}
        <h3 className="section-title">Quick Stats</h3>
        <div className="quick-stats">
          <div className="stat-card card">
            <div className="stat-icon">📅</div>
            <div><h2>{stats.totalCreated}</h2><p>Total Events</p></div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">✅</div>
            <div><h2>{stats.approved}</h2><p>Approved</p></div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">⏳</div>
            <div><h2>{stats.pending}</h2><p>Pending</p></div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">❌</div>
            <div><h2>{stats.rejected}</h2><p>Rejected</p></div>
          </div>
        </div>

        <div className="row">
          {/* UPCOMING EVENTS */}
          <div className="card upcoming">
            <h3>Upcoming Events</h3>
            {upcomingEvents.length === 0 && <p className="small">No events in this category.</p>}

            {upcomingEvents.map(ev => (
              <div key={ev.id} className="up-item">
                <span>{ev.title}</span>
                <span className={`date ${ev.status}`}>{ev.date}</span>
              </div>
            ))}
          </div>

          {/* RECENT ACTIVITIES — NOW FILTERED */}
          <div className="card activities">
            <h3>Recent Activities</h3>

            {recentActivities.length === 0 && (
              <p className="small">No recent activity for this category.</p>
            )}

            {recentActivities.map(a => (
              <div key={a.id} className="act-item">
                <p>{a.text}</p>
                <span>{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

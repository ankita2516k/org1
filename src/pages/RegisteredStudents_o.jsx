import React, { useState, useMemo } from "react";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";

import "./RegisteredStudents_o.css";

const INITIAL_STUDENTS = [
  { id: "S001", name: "Alice Johnson", email: "alice.j@example.com", roll: "2022-CS-001", regTime: "2024-03-10 10:30 AM", attendance: "present" },
  { id: "S002", name: "Bob Williams", email: "bob.w@example.com", roll: "2022-EE-005", regTime: "2024-03-10 11:15 AM", attendance: "absent" },
  { id: "S003", name: "Charlie Brown", email: "charlie.b@example.com", roll: "2022-ME-010", regTime: "2024-03-10 12:00 PM", attendance: "present" },
  { id: "S004", name: "Diana Prince", email: "diana.p@example.com", roll: "2022-CE-003", regTime: "2024-03-10 01:45 PM", attendance: "present" },
  { id: "S005", name: "Eve Adams", email: "eve.a@example.com", roll: "2022-AR-007", regTime: "2024-03-10 02:30 PM", attendance: "absent" },
  { id: "S006", name: "Frank White", email: "frank.w@example.com", roll: "2022-CS-012", regTime: "2024-03-11 09:00 AM", attendance: "present" },
];

export default function RegisteredStudents() {
  const [students] = useState(INITIAL_STUDENTS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // 🔍 Filter + Search
  const visibleStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    
    return students.filter(s => {
      // Apply search filter
      const matchesSearch = !q || (
        s.name.toLowerCase().includes(q) ||
        s.roll.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );

      // Apply attendance filter
      const matchesAttendance = (filter === "all") || (s.attendance && s.attendance.toLowerCase() === filter.toLowerCase());

      return matchesSearch && matchesAttendance;
    });
  }, [students, search, filter]);

  // ⬇ Export CSV
  function downloadCSV() {
    const rows = [
      ["ID", "Name", "Email", "Roll No", "Registration Time"],
      ...visibleStudents.map(s => [s.id, s.name, s.email, s.roll, s.regTime])
    ];

    const csv = rows.map(r =>
      r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `registered_students_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content register-page">
        <h2 className="title-main">Registered Students for 'Annual Tech Fest 2024'</h2>

        {/* 🔼 Top Controls */}
        <div className="top-controls">
          <input
            type="text"
            className="search-bar"
            placeholder="Search by Name or Roll No..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            className="filter-dropdown"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>

          {/* 🚫 Removed Start Attendance Scan */}
          <button className="download-btn" onClick={downloadCSV}>Download List</button>
        </div>

        {/* 📄 Table */}
        <div className="card table-card">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Roll No</th>
                <th>Registration Time</th>
                {/* 🚫 Removed Action Column */}
              </tr>
            </thead>

            <tbody>
              {visibleStudents.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-row">No students found.</td>
                </tr>
              ) : (
                visibleStudents.map(s => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.roll}</td>
                    <td>{s.regTime}</td>
                    {/* 🚫 Removed Mark Present Button Cell */}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

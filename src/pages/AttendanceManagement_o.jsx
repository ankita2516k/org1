import { useState } from "react";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./AttendanceManagement_o.css";

// Import the scanner UI (file you created)
import ScannerUI from "../components/ScannerUI";

export default function AttendanceManagement() {
  console.log("✓ AttendanceManagement component loaded");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [scannerOpen, setScannerOpen] = useState(false);

  const [students, setStudents] = useState([
    { id: "S001", name: "Alice Johnson", roll: "2022-CS-001", status: "Present" },
    { id: "S002", name: "Bob Williams", roll: "2022-EE-005", status: "Absent" },
    { id: "S003", name: "Charlie Brown", roll: "2022-ME-010", status: "Present" },
    { id: "S004", name: "Diana Prince", roll: "2022-CE-003", status: "Absent" }
  ]);

  // Manual status update
  const updateStatus = (id, newStatus) => {
    setStudents(prev =>
      prev.map(s => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  // Adapter: called when ScannerUI marks attendance (attendance object shape from ScannerUI)
  const onScannerMarked = (attendance) => {
    // ScannerUI returns an object like:
    // { studentId, status, payload: { studentId, rollNo, name, token }, updatedCounts, ts }
    // We'll try to extract roll number or studentId robustly:
    const payload = attendance?.payload || {};
    const scannedRoll = payload.rollNo || payload.roll || attendance.studentId || payload.studentId || payload.token;

    if (!scannedRoll) {
      alert("❌ Scanned QR did not contain a recognizable roll/student id.");
      setScannerOpen(false);
      return;
    }

    // Find whether scannedRoll matches any student's roll (or id)
    const match = students.some(s => s.roll === scannedRoll || s.id === scannedRoll || s.studentId === scannedRoll);

    if (!match) {
      alert("❌ Student not found: " + scannedRoll);
      setScannerOpen(false);
      return;
    }

    // Mark found student Present (idempotent)
    setStudents(prev =>
      prev.map(s =>
        (s.roll === scannedRoll || s.id === scannedRoll || s.studentId === scannedRoll)
          ? { ...s, status: "Present" }
          : s
      )
    );

    alert("✅ Attendance Marked Present For: " + scannedRoll);
    setScannerOpen(false);
  };

  // (Optional) Keep this if you still need a manual scan-based handler
  const handleQRSuccess = (scannedRoll) => {
    const isFound = students.some(s => s.roll === scannedRoll);

    if (!isFound) {
      alert("❌ Student not found: " + scannedRoll);
      return;
    }

    setStudents(prev =>
      prev.map(s =>
        s.roll === scannedRoll ? { ...s, status: "Present" } : s
      )
    );

    alert("Attendance Marked Present For: " + scannedRoll);
    setScannerOpen(false);
  };

  // Apply Filters
  const filteredStudents = students.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.roll.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || s.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content attendance-page">

        <h2 className="title-main">Attendance Management</h2>
        <p className="subtitle-text">Mark attendance manually or using QR scan.</p>

        <div className="summary-row">

          <div className="summary-card card">
            <h3>{students.length}</h3>
            <p>Total Registered</p>
          </div>

          <div className="summary-card card">
            <h3 className="present">
              {students.filter(s => s.status === "Present").length}
            </h3>
            <p>Marked Present</p>
          </div>

          <div className="summary-card card">
            <h3 className="absent">
              {students.filter(s => s.status === "Absent").length}
            </h3>
            <p>Marked Absent</p>
          </div>

          <button className="scan-btn" onClick={() => {
            console.log("✓ Scan button clicked");
            setScannerOpen(true);
          }}>
            Start QR Attendance Scan
          </button>
        </div>

        <div className="filters">

          <input
            type="text"
            className="search-bar"
            placeholder="Search by Name or Roll No..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="status-dropdown"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">Filter by Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>

        <div className="card table-card">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Roll No</th>
                <th>Status</th>
                <th>Mark Attendance</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map(s => (
                <tr key={s.id} className={s.status === "Present" ? "row-present" : "row-absent"}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.roll}</td>

                  <td>
                    <span className={`badge ${s.status.toLowerCase()}`}>
                      {s.status}
                    </span>
                  </td>

                  <td>
                    {s.status === "Present" ? (
                      <button className="absent-btn" onClick={() => updateStatus(s.id, "Absent")}>
                        Mark Absent
                      </button>
                    ) : (
                      <button className="present-btn" onClick={() => updateStatus(s.id, "Present")}>
                        Mark Present
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scanner modal: shown when scannerOpen is true */}
      {scannerOpen && (
        <ScannerUI
          eventId="EVENT_LOCAL_TEST"         // change as needed
          onClose={() => setScannerOpen(false)}
          onMarked={onScannerMarked}
          // backendUrl="/api/attendance/scan" // set this when you add backend
        />
      )}
    </>
  );
}

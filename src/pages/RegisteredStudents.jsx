import React, { useState, useMemo, useRef, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Html5Qrcode } from "html5-qrcode";

import "./RegisteredStudents.css";

const INITIAL_STUDENTS = [
  { id: "S001", name: "Alice Johnson", email: "alice.j@example.com", roll: "2022-CS-001", regTime: "2024-03-10 10:30 AM", status: "absent" },
  { id: "S002", name: "Bob Williams", email: "bob.w@example.com", roll: "2022-EE-005", regTime: "2024-03-10 11:15 AM", status: "absent" },
  { id: "S003", name: "Charlie Brown", email: "charlie.b@example.com", roll: "2022-ME-010", regTime: "2024-03-10 12:00 PM", status: "absent" },
  { id: "S004", name: "Diana Prince", email: "diana.p@example.com", roll: "2022-CE-003", regTime: "2024-03-10 01:45 PM", status: "absent" },
  { id: "S005", name: "Eve Adams", email: "eve.a@example.com", roll: "2022-AR-007", regTime: "2024-03-10 02:30 PM", status: "absent" },
  { id: "S006", name: "Frank White", email: "frank.w@example.com", roll: "2022-CS-012", regTime: "2024-03-11 09:00 AM", status: "absent" },
];

export default function RegisteredStudents() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | present | absent
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanInput, setScanInput] = useState("");
  const [scanMessage, setScanMessage] = useState("");
  const [cameraPermissionDenied, setCameraPermissionDenied] = useState(false);

  const qrRef = useRef(null);            // holds Html5Qrcode instance
  const qrRegionId = "qr-reader";       // id of div where camera renders

  // Derived filtered list
  const visibleStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter(s => {
      if (filter === "present" && s.status !== "present") return false;
      if (filter === "absent" && s.status !== "absent") return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.roll.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );
    });
  }, [students, search, filter]);

  function togglePresent(id) {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: s.status === "present" ? "absent" : "present" } : s));
  }

  // Manual scan submit (text fallback)
  function handleScanSubmit(e) {
    if (e) e.preventDefault();
    const query = scanInput.trim();
    if (!query) {
      setScanMessage("Please enter or scan a Roll No.");
      return;
    }
    const ok = markPresentByCode(query);
    if (ok) setScanInput("");
  }

  // Mark present by roll or id, update message
  function markPresentByCode(code) {
    const idx = students.findIndex(s => s.roll.toLowerCase() === code.toLowerCase() || s.id.toLowerCase() === code.toLowerCase());
    if (idx === -1) {
      setScanMessage(`No student found for "${code}"`);
      return false;
    }
    const found = students[idx];
    setStudents(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], status: "present" };
      return copy;
    });
    setScanMessage(`Marked ${found.name} present ✅`);
    return true;
  }

  // Helper: try getUserMedia with strategies to force prompt and handle fallback
  async function requestCameraPermissionWithFallback() {
    // Strategy 1: prefer environment (rear camera on phones)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } } });
      stream.getTracks().forEach(t => t.stop());
      return { granted: true };
    } catch (err1) {
      // If overconstrained, try a looser constraint
      if (err1 && err1.name === "OverconstrainedError") {
        try {
          const stream2 = await navigator.mediaDevices.getUserMedia({ video: true });
          stream2.getTracks().forEach(t => t.stop());
          return { granted: true };
        } catch (err2) {
          return { granted: false, error: err2 };
        }
      }
      // NotAllowedError - user denied
      return { granted: false, error: err1 };
    }
  }

  // OPEN QR SCANNER: requests permission first, then starts Html5Qrcode
  async function openScanner() {
    setScanInput("");
    setScanMessage("");
    setCameraPermissionDenied(false);
    setScannerOpen(true);

    // 1) request camera permission (this triggers the browser permission prompt reliably)
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setScanMessage("Camera API not supported in this browser.");
      return;
    }

    try {
      const perm = await requestCameraPermissionWithFallback();
      if (!perm.granted) {
        // permission denied or other issue
        const errName = perm.error && (perm.error.name || perm.error.message);
        console.warn("Camera permission/fallback failed:", perm.error);
        if (perm.error && (perm.error.name === "NotAllowedError" || perm.error.name === "SecurityError")) {
          setCameraPermissionDenied(true);
          setScanMessage("Camera permission denied. Click 'Retry Camera Permission' or allow camera in browser settings.");
        } else if (perm.error && perm.error.name === "NotFoundError") {
          setScanMessage("No camera found on this device.");
        } else {
          setScanMessage("Unable to access camera: " + (errName || "unknown error"));
        }
        return;
      }
    } catch (err) {
      console.error("Permission request failed:", err);
      setScanMessage("Camera permission request failed: " + (err?.message || err?.name || "unknown"));
      return;
    }

    // 2) permission granted — start Html5Qrcode
    setTimeout(async () => {
      try {
        // Stop/clear any existing instance first
        if (qrRef.current) {
          try { await qrRef.current.stop(); } catch (e) { /* ignore */ }
          try { qrRef.current.clear(); } catch (e) { /* ignore */ }
          qrRef.current = null;
        }

        const html5QrCode = new Html5Qrcode(qrRegionId);
        qrRef.current = html5QrCode;

        await html5QrCode.start(
          { facingMode: { ideal: "environment" } },
          { fps: 10, qrbox: 250 },
          (decodedText) => {
            const code = decodedText?.trim();
            if (code) {
              const success = markPresentByCode(code);
              if (success) {
                // leave message visible a short time then clear
                setTimeout(() => setScanMessage(""), 2000);
              }
            }
          },
          (errorMessage) => {
            // per-frame decode errors are common, ignore or log in debug mode
            // console.debug("QR frame error:", errorMessage);
          }
        );

        setScanMessage("Camera started. Point the QR at the camera.");
      } catch (err) {
        console.error("Html5Qrcode.start error:", err);
        setScanMessage("Failed to start camera scanner: " + (err?.message || err?.name || "unknown"));
        if (err && (err.name === "NotAllowedError" || err.name === "SecurityError")) {
          setCameraPermissionDenied(true);
        }
      }
    }, 250);
  }

  // CLOSE scanner and cleanup
  async function closeScanner() {
    setScannerOpen(false);
    setScanInput("");
    // stop & clear camera if running
    if (qrRef.current) {
      try {
        await qrRef.current.stop();
      } catch (e) {
        // ignore stop errors
        console.warn("Error stopping qrRef:", e);
      }
      try {
        qrRef.current.clear();
      } catch (e) {
        // ignore
      }
      qrRef.current = null;
    }
    setScanMessage("");
    setCameraPermissionDenied(false);
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (qrRef.current) {
        qrRef.current.stop().catch(()=>{}).finally(() => {
          try { qrRef.current.clear(); } catch(e) {}
          qrRef.current = null;
        });
      }
    };
  }, []);

  function downloadCSV() {
    const rows = [
      ["ID","Name","Email","Roll No","Registration Time","Status"],
      ...visibleStudents.map(s => [s.id, s.name, s.email, s.roll, s.regTime, s.status])
    ];
    const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `registered_students_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content register-page">
        <h2 className="title-main">Registered Students for 'Annual Tech Fest 2024'</h2>

        {/* Top Controls */}
        <div className="top-controls">
          <input
            type="text"
            className="search-bar"
            placeholder="Search by Name or Roll No..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search students"
          />

          <select className="filter-dropdown" value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter by status">
            <option value="all">All</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>

          <button className="scan-btn" onClick={openScanner}>Start Attendance Scan</button>
          <button className="download-btn" onClick={downloadCSV}>Download List</button>
        </div>

        {/* Table */}
        <div className="card table-card">
          <table className="student-table" role="table" aria-label="Registered students">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Roll No</th>
                <th>Registration Time</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {visibleStudents.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">No students found.</td>
                </tr>
              ) : visibleStudents.map(s => (
                <tr key={s.id} className={s.status === "present" ? "row-present" : ""}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.roll}</td>
                  <td>{s.regTime}</td>
                  <td>
                    <button
                      className={`mark-btn ${s.status === "present" ? "present" : ""}`}
                      onClick={() => togglePresent(s.id)}
                      aria-pressed={s.status === "present"}
                    >
                      {s.status === "present" ? "Present" : "Mark Present"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* QR Scanner Modal */}
        {scannerOpen && (
          <div className="scanner-backdrop" role="dialog" aria-modal="true">
            <div className="scanner-modal qr-modal">
              <h3>QR Attendance Scanner</h3>
              <p className="small">Point the camera at the student's QR code. You can also type a Roll No below and press Enter.</p>

              {/* QR camera region */}
              <div id={qrRegionId} className="qr-reader" />

              {/* Manual fallback */}
              <form onSubmit={handleScanSubmit} className="scan-form" style={{ marginTop: 12 }}>
                <input
                  className="scan-input"
                  placeholder="Enter Roll No or Student ID..."
                  value={scanInput}
                  onChange={e => { setScanInput(e.target.value); setScanMessage(""); }}
                  aria-label="Manual scan input"
                />
                <div className="scan-actions">
                  <button type="submit" className="btn scan-do">Mark Present</button>
                  <button type="button" className="btn scan-close" onClick={closeScanner}>Close</button>
                </div>
              </form>

              <div className="scan-message" role="status" style={{ marginTop: 10 }}>{scanMessage}</div>

              {/* Permission retry UI */}
              {cameraPermissionDenied && (
                <>
                  <div className="permission-warning" style={{ marginTop: 10 }}>
                    Camera permission was denied. Click retry to prompt permission again.
                  </div>
                  <button
                    className="btn scan-do"
                    style={{ marginTop: 10, width: "100%" }}
                    onClick={openScanner}
                  >
                    Retry Camera Permission
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

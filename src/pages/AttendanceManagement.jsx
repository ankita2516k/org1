import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./AttendanceManagement.css";

export default function AttendanceManagement() {
  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content attendance-page">

        <h2 className="title-main">Attendance Management</h2>
        <p className="subtitle-text">
          Track student attendance for your events. Mark presence manually or conduct a QR-based scan.
        </p>

        {/* Summary Row */}
        <div className="summary-row">
          <div className="summary-card card">
            <h3>120</h3>
            <p>Total Registered</p>
          </div>

          <div className="summary-card card">
            <h3 className="present">98</h3>
            <p>Marked Present</p>
          </div>

          <div className="summary-card card">
            <h3 className="absent">22</h3>
            <p>Marked Absent</p>
          </div>

          <button className="scan-btn">Start QR Attendance Scan</button>
        </div>

        {/* Filters */}
        <div className="filters">
          <select className="event-dropdown">
            <option>Select Event</option>
            <option>Annual Tech Fest 2024</option>
            <option>Cultural Gala Night</option>
            <option>Sports Day 2024</option>
          </select>

          <input
            type="text"
            className="search-bar"
            placeholder="Search by Name or Roll No..."
          />

          <select className="status-dropdown">
            <option>Filter by Status</option>
            <option>Present</option>
            <option>Absent</option>
          </select>
        </div>

        {/* Attendance Table */}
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
              <tr className="row-present">
                <td>S001</td>
                <td>Alice Johnson</td>
                <td>2022-CS-001</td>
                <td><span className="badge present">Present</span></td>
                <td>
                  <button className="absent-btn">Mark Absent</button>
                </td>
              </tr>

              <tr className="row-absent">
                <td>S002</td>
                <td>Bob Williams</td>
                <td>2022-EE-005</td>
                <td><span className="badge absent">Absent</span></td>
                <td>
                  <button className="present-btn">Mark Present</button>
                </td>
              </tr>

              <tr className="row-present">
                <td>S003</td>
                <td>Charlie Brown</td>
                <td>2022-ME-010</td>
                <td><span className="badge present">Present</span></td>
                <td>
                  <button className="absent-btn">Mark Absent</button>
                </td>
              </tr>

              <tr className="row-absent">
                <td>S004</td>
                <td>Diana Prince</td>
                <td>2022-CE-003</td>
                <td><span className="badge absent">Absent</span></td>
                <td>
                  <button className="present-btn">Mark Present</button>
                </td>
              </tr>
            </tbody>

          </table>
        </div>
      </div>
    </>
  );
}

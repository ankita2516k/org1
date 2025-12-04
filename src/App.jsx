import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import DashboardHome from "./pages/DashboardHome";
import CreateEvent from "./pages/CreateEvent";
import EventStatus from "./pages/EventStatus";
import RegisteredStudents from "./pages/RegisteredStudents";
import HighlightsUpload from "./pages/HighlightsUpload";
import FeedbackRatings from "./pages/FeedbackRatings";
import Notifications from "./pages/Notifications";
import AttendanceManagement from "./pages/AttendanceManagement";   // ⭐ IMPORTANT

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardHome />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/event-status" element={<EventStatus />} />
        <Route path="/registered-students" element={<RegisteredStudents />} />

        {/* FIXED ROUTE */}
        <Route path="/attendance-management" element={<AttendanceManagement />} />

        <Route path="/highlights-upload" element={<HighlightsUpload />} />
        <Route path="/feedback" element={<FeedbackRatings />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </Router>
  );
}

export default App;

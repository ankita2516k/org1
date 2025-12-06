// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import DashboardHome from "./pages/DashboardHome_o";
import CreateEvent from "./pages/CreateEvent_o";
import EventStatus from "./pages/EventStatus_o";
import RegisteredStudents from "./pages/RegisteredStudents_o";
import HighlightsUpload from "./pages/HighlightsUpload_o";
import FeedbackRatings from "./pages/FeedbackRatings_o";
import Notifications from "./pages/Notifications_o";
import AttendanceManagement from "./pages/AttendanceManagement_o";
import OrganizerProfile from "./pages/OrganizerProfile_o";
import OrganizerEventsDetails from "./pages/OrganizerEventsDetails_o";


import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* 🔹 When URL is "/", redirect to your main dashboard route */}
        <Route path="/" element={<Navigate to="/_o" replace />} />

        {/* 🔹 Your existing routes */}
        <Route path="/_o" element={<DashboardHome />} />
        <Route path="/create-event_o" element={<CreateEvent />} />
        <Route path="/event-status_o" element={<EventStatus />} />
        <Route path="/registered-students_o" element={<RegisteredStudents />} />
        <Route path="/attendance-management_o" element={<AttendanceManagement />} />
        <Route path="/highlights-upload_o" element={<HighlightsUpload />} />
        <Route path="/feedback_o" element={<FeedbackRatings />} />
        <Route path="/notifications_o" element={<Notifications />} />
        <Route path="/organizer-profile_o" element={<OrganizerProfile />} />
        <Route path="/organizer-events" element={<OrganizerEventsDetails />} />



      </Routes>
    </Router>
  );
}

export default App;

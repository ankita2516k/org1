import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./Notifications_o.css";

export default function Notifications() {
  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content notifications-page">

        <h2 className="title-main">Notifications</h2>
        <p className="subtitle-text">
          Stay updated with your latest event status, approvals, student activity and alerts.
        </p>

        <div className="card notifications-list">

          {/* Notification 1 */}
          <div className="notif-item unread">
            <div className="notif-icon blue">🔔</div>
            <div className="notif-content">
              <h4>Your event "Annual Tech Fest 2024" has been approved!</h4>
              <p className="notif-text">
                Congratulations! Your event has been reviewed and approved by the administrator.
              </p>
              <span className="notif-time">2 hours ago</span>
            </div>
          </div>

          {/* Notification 2 */}
          <div className="notif-item">
            <div className="notif-icon green">📥</div>
            <div className="notif-content">
              <h4>20 new students registered for your event</h4>
              <p className="notif-text">
                A new batch of students have signed up. Check the Registered Students section.
              </p>
              <span className="notif-time">5 hours ago</span>
            </div>
          </div>

          {/* Notification 3 */}
          <div className="notif-item">
            <div className="notif-icon yellow">⚠️</div>
            <div className="notif-content">
              <h4>Pending Action: Upload Event Highlights</h4>
              <p className="notif-text">
                Don’t forget to add photos for the last approved event.
              </p>
              <span className="notif-time">Yesterday, 4:30 PM</span>
            </div>
          </div>

          {/* Notification 4 */}
          <div className="notif-item">
            <div className="notif-icon red">📛</div>
            <div className="notif-content">
              <h4>Event rejected: "Sports Day 2024"</h4>
              <p className="notif-text">
                Your event has been rejected due to insufficient details. Please resubmit.
              </p>
              <span className="notif-time">2 days ago</span>
            </div>
          </div>

          {/* Notification 5 */}
          <div className="notif-item">
            <div className="notif-icon purple">📣</div>
            <div className="notif-content">
              <h4>New feedback received!</h4>
              <p className="notif-text">
                You have received 12 new feedback reviews on your recent event.
              </p>
              <span className="notif-time">3 days ago</span>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

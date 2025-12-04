import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./HighlightsUpload.css";

export default function HighlightsUpload() {
  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content highlights-container">

        <h2 className="page-title">Event Highlights</h2>

        {/* Upload New Highlights */}
        <div className="card upload-card">
          <h3>Upload New Highlights</h3>
          <p className="upload-desc">
            Drag and drop your event photos and videos here, or click to browse files.
          </p>

          <div className="upload-box">
            <div className="upload-icon">⬆</div>
            <p className="upload-text">Drag & drop your photos or videos here</p>
            <p className="or-text">- OR -</p>
            <button className="browse-btn">Browse Files</button>
          </div>
        </div>

        {/* Recently Uploaded Highlights */}
        <div className="recent-section">
          <h3>Recently Uploaded Highlights</h3>
          <p className="section-desc">
            Browse through the latest photos and videos from your events.
          </p>
        </div>

        <div className="highlight-grid">

          {/* Card 1 – Freshers Fest */}
          <div className="highlight-card card">
            <img 
              src="https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=1000&q=80"
              className="highlight-img"
            />
            <h4>Freshers Fest 2024 - Fun Moments</h4>
            <div className="btn-row">
              <button className="view-btn">View</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          {/* Card 2 – Tech Summit */}
          <div className="highlight-card card">
            <img 
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80"
              className="highlight-img"
            />
            <h4>Annual Tech Summit – Keynote Speaker</h4>
            <div className="btn-row">
              <button className="view-btn">View</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          {/* Card 3 – Concert / Music Event */}
          <div className="highlight-card card">
            <img 
              src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=80"
              className="highlight-img"
            />
            <h4>Spring Concert Series - Band Performance</h4>
            <div className="btn-row">
              <button className="view-btn">View</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          {/* Card 4 – Sports Day */}
          <div className="highlight-card card">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3RhZmZ8ZW58MHx8MHx8fDA%3D"
              className="highlight-img"
            />
            <h4>Intra-College Sports Day - Relay Race</h4>
            <div className="btn-row">
              <button className="view-btn">View</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          {/* Card 5 – Science Fair */}
          <div className="highlight-card card">
            <img 
              src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=1000&q=80"
              className="highlight-img"
            />
            <h4>Science & Innovation Fair - Best Project</h4>
            <div className="btn-row">
              <button className="view-btn">View</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          {/* Card 6 – Community Drive */}
          <div className="highlight-card card">
            <img 
              src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1000&q=80"
              className="highlight-img"
            />
            <h4>Community Service Drive - Green Campus</h4>
            <div className="btn-row">
              <button className="view-btn">View</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}

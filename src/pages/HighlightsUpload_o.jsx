import { useState } from "react";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./HighlightsUpload_o.css";

export default function HighlightsUpload() {
  const [highlights, setHighlights] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [modalItem, setModalItem] = useState(null);

  // Open file input
  const handleBrowseClick = () => {
    document.getElementById("fileInput").click();
  };

  // Handle file selection
  const handleFiles = (files) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    const url = URL.createObjectURL(file);

    const title = prompt("Enter a title for this highlight:");

    if (!title) {
      alert("Upload cancelled. Title is required.");
      return;
    }

    const newHighlight = {
      id: Date.now(),
      title,
      file,
      preview: url,
      type: file.type.startsWith("video") ? "video" : "image",
    };

    setHighlights((prev) => [newHighlight, ...prev]);
  };

  // Drag & drop events
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = e.dataTransfer.files;
    handleFiles(files);
  };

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

          {/* Upload Box */}
          <div
            className="upload-box"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
              borderColor: dragActive ? "#006dff" : "#c7d8ff",
              background: dragActive ? "#eef5ff" : "#f8faff",
            }}
          >
            <div className="upload-icon">⬆</div>
            <p className="upload-text">Drag & drop your photos or videos here</p>
            <p className="or-text">- OR -</p>

            <button className="browse-btn" onClick={handleBrowseClick}>
              Browse Files
            </button>

            {/* Hidden file input */}
            <input
              id="fileInput"
              type="file"
              accept="image/*,video/*"
              style={{ display: "none" }}
              onChange={(e) => handleFiles(e.target.files)}
            />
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

          {/* Render uploaded highlights first */}
          {highlights.map((item) => (
            <div key={item.id} className="highlight-card card">
              {item.type === "image" ? (
                <img src={item.preview} className="highlight-img" />
              ) : (
                <video className="highlight-img" controls>
                  <source src={item.preview} />
                </video>
              )}

              <h4>{item.title}</h4>

              <div className="btn-row">
                <button className="view-btn" onClick={() => setModalItem(item)}>
                  View
                </button>
                <button
                  className="delete-btn"
                  onClick={() =>
                    setHighlights((prev) => prev.filter((x) => x.id !== item.id))
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {/* Your existing sample highlight cards (unchanged UI) */}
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

        </div>
      </div>

      {/* Modal for viewing highlights */}
      {modalItem && (
        <div className="modal-overlay" onClick={() => setModalItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalItem(null)}>✕</button>
            
            {modalItem.type === "image" ? (
              <img src={modalItem.preview} className="modal-media" alt={modalItem.title} />
            ) : (
              <video className="modal-media" controls autoPlay>
                <source src={modalItem.preview} />
              </video>
            )}
            
            <h3>{modalItem.title}</h3>
          </div>
        </div>
      )}
    </>
  );
}

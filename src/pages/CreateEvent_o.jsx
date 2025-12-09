import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./CreateEvent_o.css";

function todayISODate() {
  const d = new Date();
  d.setHours(0,0,0,0);
  return d.toISOString().slice(0,10);
}

export default function CreateEvent() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    date: todayISODate(),
    time: "",
    venue: "",
    category: "",
    rules: "",
  });

  const [posterFile, setPosterFile] = useState(null);
  const [posterPreview, setPosterPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  const dropRef = useRef(null);

  useEffect(() => {
    // revoke preview URL when file changes/unmount
    return () => {
      if (posterPreview) URL.revokeObjectURL(posterPreview);
    };
  }, [posterPreview]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // clear field-level error
    setErrors(prev => ({ ...prev, [name]: null }));
  }

  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = "Event name is required.";
    if (!form.description.trim()) err.description = "Description is required.";
    if (!form.date) err.date = "Date is required.";
    else if (form.date < todayISODate()) err.date = "Date cannot be in the past.";
    if (!form.time) err.time = "Time is required.";
    if (!form.venue.trim()) err.venue = "Venue is required.";
    if (!form.category) err.category = "Category is required.";
    // poster optional but if present, validate type & size
    if (posterFile) {
      if (!posterFile.type.startsWith("image/")) err.poster = "Poster must be an image file.";
      if (posterFile.size > 5 * 1024 * 1024) err.poster = "Poster must be smaller than 5MB.";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function handleFile(file) {
    if (!file) return;
    // accept only images
    if (!file.type.startsWith("image/")) {
      setErrors(prev => ({ ...prev, poster: "Only image files accepted." }));
      return;
    }
    // limit size
    if (file.size > 5 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, poster: "Image must be smaller than 5MB." }));
      return;
    }
    setPosterFile(file);
    const url = URL.createObjectURL(file);
    setPosterPreview(url);
    setErrors(prev => ({ ...prev, poster: null }));
  }

  function onFileChange(e) {
    const file = e.target.files && e.target.files[0];
    handleFile(file);
  }

  // Drag & drop handlers
  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;
    function onDragOver(e) {
      e.preventDefault();
      el.classList.add("drag-over");
    }
    function onDragLeave(e) {
      e.preventDefault();
      el.classList.remove("drag-over");
    }
    function onDrop(e) {
      e.preventDefault();
      el.classList.remove("drag-over");
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      handleFile(file);
    }
    el.addEventListener("dragover", onDragOver);
    el.addEventListener("dragleave", onDragLeave);
    el.addEventListener("drop", onDrop);
    return () => {
      el.removeEventListener("dragover", onDragOver);
      el.removeEventListener("dragleave", onDragLeave);
      el.removeEventListener("drop", onDrop);
    };
  }, [dropRef.current]);

  function clearPoster() {
    if (posterPreview) URL.revokeObjectURL(posterPreview);
    setPosterPreview("");
    setPosterFile(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      // focus first error field
      const firstError = Object.keys(errors)[0];
      return;
    }
    setSubmitting(true);

    // Build event object
    const newEvent = {
      id: "evt_" + Date.now(),
      name: form.name.trim(),
      description: form.description.trim(),
      date: form.date,
      time: form.time,
      venue: form.venue.trim(),
      category: form.category,
      rules: form.rules.trim(),
      posterName: posterFile ? posterFile.name : null,
      createdAt: new Date().toISOString(),
      status: "pending"
    };

    // Save to localStorage (demo). In production, send to your API.
    try {
      const existing = JSON.parse(localStorage.getItem("events") || "[]");
      existing.unshift(newEvent);
      localStorage.setItem("events", JSON.stringify(existing));
      // Optionally store poster in localStorage as base64 (not recommended for large files)
      if (posterFile) {
        const reader = new FileReader();
        reader.onload = () => {
          // save small previews only
          try {
            localStorage.setItem("lastPoster", reader.result);
          } catch (err) {
            // ignore quota errors
          }
        };
        reader.readAsDataURL(posterFile);
      }
      // success feedback and navigate
      setTimeout(() => {
        setSubmitting(false);
        navigate("/event-status_o");
      }, 600);
    } catch (err) {
      setSubmitting(false);
      alert("Failed to save event. Check console for details.");
      console.error(err);
    }
  }

  const isFormValidPreview = form.name && form.description && form.date && form.time && form.venue;

  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content create-event-page">
        <h2 className="title-main">Event Management</h2>

        <form className="card event-form-container" onSubmit={handleSubmit} noValidate>
          <h3 className="form-title">Create New Event</h3>
          <p className="form-subtitle">
            Fill out the details below to submit your event for administrator approval.
          </p>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Event Name <span aria-hidden>*</span></label>
              <input id="name" name="name" type="text" placeholder="College Annual Fest" value={form.name} onChange={onChange} aria-invalid={!!errors.name} />
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>

            <div className="form-group full">
              <label htmlFor="description">Event Description <span aria-hidden>*</span></label>
              <textarea id="description" name="description" rows="3" placeholder="An exciting annual celebration..." value={form.description} onChange={onChange} aria-invalid={!!errors.description}></textarea>
              {errors.description && <div className="field-error">{errors.description}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="date">Event Date <span aria-hidden>*</span></label>
              <input id="date" name="date" type="date" value={form.date} onChange={onChange} min={todayISODate()} aria-invalid={!!errors.date} />
              {errors.date && <div className="field-error">{errors.date}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="time">Event Time <span aria-hidden>*</span></label>
              <input id="time" name="time" type="time" value={form.time} onChange={onChange} aria-invalid={!!errors.time} />
              {errors.time && <div className="field-error">{errors.time}</div>}
            </div>

            <div className="form-group full">
              <label htmlFor="venue">Event Venue <span aria-hidden>*</span></label>
              <input id="venue" name="venue" type="text" placeholder="University Main Auditorium" value={form.venue} onChange={onChange} aria-invalid={!!errors.venue} />
              {errors.venue && <div className="field-error">{errors.venue}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Event Category <span aria-hidden>*</span></label>
              <select id="category" name="category" value={form.category} onChange={onChange} aria-invalid={!!errors.category}>
                <option value="">Select a category</option>
                <option value="technical">Technical</option>
                <option value="cultural">Cultural</option>
                <option value="sports">Sports</option>
                <option value="academic">Academic</option>
                <option value="social">Social</option>
                <option value="others">Others</option>
              </select>
              {errors.category && <div className="field-error">{errors.category}</div>}
            </div>

            {/* Poster Upload */}
            <div className="form-group full">
              <label>Event Poster Upload</label>
              <div
                ref={dropRef}
                className="upload-box"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter") fileInputRef.current?.click(); }}
                aria-label="Drag and drop poster here or click to upload"
                role="button"
                onClick={() => fileInputRef.current?.click()}
              >
                {posterPreview ? (
                  <div className="poster-preview">
                    <img src={posterPreview} alt="Poster preview" />
                    <div className="poster-actions">
                      <button type="button" className="btn-outline small" onClick={clearPoster}>Remove</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="upload-icon">⬆</div>
                    <p>
                      Drag & drop your event poster here or <span className="upload-link">click to upload</span>
                    </p>
                    <p className="small text-muted">PNG, JPG, GIF — max 5MB</p>
                  </>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={onFileChange} style={{ display: "none" }} />
              </div>
              {errors.poster && <div className="field-error">{errors.poster}</div>}
            </div>

            {/* Rules */}
            <div className="form-group full">
              <label htmlFor="rules">Rules & Instructions</label>
              <textarea id="rules" name="rules" rows="3" placeholder="All participants must register..." value={form.rules} onChange={onChange}></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <div className="submit-row">
            <button
              className="submit-btn"
              type="submit"
              disabled={!isFormValidPreview || submitting}
              aria-disabled={!isFormValidPreview || submitting}
            >
              {submitting ? "Submitting..." : "Submit Event for Approval"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

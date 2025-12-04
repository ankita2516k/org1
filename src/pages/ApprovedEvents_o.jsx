import React, {useState, useMemo} from 'react';
import {useNavigate} from 'react-router-dom';
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./ApprovedEvents_o.css";

const SAMPLE_EVENTS = [
  {
    id: 1,
    title: "Tech Symposium 2024",
    desc: "A full-day technology symposium with guest speakers, workshops and project showcases.",
    date: "2024-09-20",
    category: "technical",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Cultural Gala Night",
    desc: "An evening of vibrant cultural performances—dance, music, drama, and artistic showcases.",
    date: "2024-11-15",
    category: "cultural",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "Sports Day",
    desc: "Inter-college sports events, competitions and awards.",
    date: "2024-09-20",
    category: "sports",
    img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80"
  }
];

export default function ApprovedEvents() {
  const navigate = useNavigate();
  const [events] = useState(SAMPLE_EVENTS);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const filtered = useMemo(() => {
    return events.filter(e => {
      if (category !== 'all' && e.category !== category) return false;
      if (search && !([e.title, e.desc].join(' ').toLowerCase().includes(search.toLowerCase()))) return false;
      if (fromDate && e.date < fromDate) return false;
      if (toDate && e.date > toDate) return false;
      return true;
    });
  }, [events, category, search, fromDate, toDate]);

  function handleManage(id){
    // navigate to AttendanceManagement page with state
    navigate('/attendance-management', { state: { eventId: id } });
  }
  function handleUpload(id){
    navigate('/highlights-upload', { state: { eventId: id } });
  }

  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content approved-events-page">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:20}}>
          <div>
            <h2 className="page-title">Events</h2>
            <p className="page-subtitle">
              Manage your events — oversee registered students, track attendance, and upload highlights.
            </p>
          </div>

          <div className="filter-panel">
            <input aria-label="Search events" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search title or description" />
            <select aria-label="Filter by category" value={category} onChange={e=>setCategory(e.target.value)}>
              <option value="all">All categories</option>
              <option value="technical">Technical</option>
              <option value="cultural">Cultural</option>
              <option value="sports">Sports</option>
              <option value="others">Others</option>
            </select>
            <input aria-label="From date" type="date" value={fromDate} onChange={e=>setFromDate(e.target.value)} />
            <input aria-label="To date" type="date" value={toDate} onChange={e=>setToDate(e.target.value)} />
            <button className="btn-outline" onClick={() => { setSearch(''); setCategory('all'); setFromDate(''); setToDate(''); }}>Reset</button>
          </div>
        </div>

        <div style={{marginTop:18, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:18}}>
          {filtered.length === 0 && (
            <div className="card" style={{gridColumn:'1/-1'}}>
              No events match your filters.
            </div>
          )}
          {filtered.map(ev => (
            <div key={ev.id} className="event-card card">
              <img src={ev.img} className="event-img" alt={ev.title} />
              <div className="event-info">
                <h3>{ev.title}</h3>
                <p className="event-desc">{ev.desc}</p>
                <p className="event-date">Date: {new Date(ev.date).toLocaleDateString()}</p>
                <div className="event-actions" style={{marginTop:8}}>
                  <button className="btn" onClick={() => handleManage(ev.id)}>Manage Attendance</button>
                  <button className="btn btn-outline" onClick={() => handleUpload(ev.id)} style={{marginLeft:8}}>Upload Highlights</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

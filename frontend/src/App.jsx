
import React from "react";
import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import {
  ShieldCheck,
  GraduationCap,
  LogOut,
  PlusCircle,
  ClipboardList,
  RefreshCw
} from "lucide-react";

const categories = ["Classroom", "Hostel", "Library", "Wi-Fi", "Water", "Cleanliness", "Other"];
const emptyForm = { title: "", description: "", category: "Classroom", location: "" };

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("cc_token") || "");
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("login");
  const [auth, setAuth] = useState({ name: "", email: "", password: "" });
  const [form, setForm] = useState(emptyForm);
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadComplaints(activeToken = token) {
    const data = await api("/complaints", { token: activeToken });
    setComplaints(data.complaints);
  }

  useEffect(() => {
    if (!token) return;
    api("/auth/me", { token })
      .then(data => setUser(data.user))
      .then(() => loadComplaints(token))
      .catch(() => {
        localStorage.removeItem("cc_token");
        setToken("");
        setUser(null);
      });
  }, [token]);

  const stats = useMemo(() => ({
    total: complaints.length,
    pending: complaints.filter(c => c.status === "Pending").length,
    progress: complaints.filter(c => c.status === "In Progress").length,
    resolved: complaints.filter(c => c.status === "Resolved").length
  }), [complaints]);

  async function handleAuth(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(auth)
      });
      localStorage.setItem("cc_token", data.token);
      setUser(data.user);
      setToken(data.token);
      setNotice(`Welcome, ${data.user.name}!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function submitComplaint(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      await api("/complaints", {
        token,
        method: "POST",
        body: JSON.stringify(form)
      });
      setForm(emptyForm);
      await loadComplaints();
      setNotice("Your complaint was submitted successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, status, adminNote) {
    setError("");
    try {
      await api(`/complaints/${id}/status`, {
        token,
        method: "PATCH",
        body: JSON.stringify({ status, adminNote })
      });
      await loadComplaints();
      setNotice("Complaint status updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  function logout() {
    localStorage.removeItem("cc_token");
    setToken("");
    setUser(null);
    setComplaints([]);
    setNotice("");
    setError("");
  }

  if (!token || !user) {
    return (
      <main className="auth-shell">
        <section className="auth-card">
          <div className="brand-mark"><ShieldCheck size={30} /></div>
          <p className="eyebrow">CAMPUS SUPPORT, SIMPLIFIED</p>
          <h1>CampusCare</h1>
          <p className="muted">
            A better way to report campus issues and follow their progress.
          </p>
          <div className="tabs">
            <button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }}>Login</button>
            <button className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setError(""); }}>Create account</button>
          </div>
          <form onSubmit={handleAuth} className="stack">
            {mode === "register" && (
              <label>
                Full name
                <input required value={auth.name} onChange={e => setAuth({ ...auth, name: e.target.value })} placeholder="Your name" />
              </label>
            )}
            <label>
              Email address
              <input required type="email" value={auth.email} onChange={e => setAuth({ ...auth, email: e.target.value })} placeholder="you@college.edu" />
            </label>
            <label>
              Password
              <input required minLength="6" type="password" value={auth.password} onChange={e => setAuth({ ...auth, password: e.target.value })} placeholder="At least 6 characters" />
            </label>
            {error && <p className="alert error">{error}</p>}
            <button className="primary full" disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Login to CampusCare" : "Create student account"}
            </button>
          </form>
          <p className="small muted">Student accounts are created with the student role.</p>
        </section>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark small-mark"><ShieldCheck size={23} /></div>
          <div><strong>CampusCare</strong><small>Campus issue management</small></div>
        </div>
        <div className="user-area">
          <span className="role">{user.role}</span>
          <span className="user-name">{user.name}</span>
          <button className="logout-btn" onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      <main className="content">
        <section className="welcome">
          <div>
            <p className="eyebrow">{user.role === "admin" ? "ADMIN WORKSPACE" : "STUDENT WORKSPACE"}</p>
            <h1>{user.role === "admin" ? "Issue management" : `Hello, ${user.name.split(" ")[0]} 👋`}</h1>
            <p className="muted">
              {user.role === "admin" ? "Review reports and keep students updated." : "Report a campus issue and track it until it is resolved."}
            </p>
          </div>
          <button className="secondary" onClick={() => loadComplaints()}>
            <RefreshCw size={16} /> Refresh
          </button>
        </section>

        {error && <p className="alert error">{error}</p>}
        {notice && <p className="alert success">{notice}</p>}

        <section className="stats">
          <Stat label="Total issues" value={stats.total} icon={<ClipboardList />} />
          <Stat label="Pending" value={stats.pending} />
          <Stat label="In progress" value={stats.progress} />
          <Stat label="Resolved" value={stats.resolved} />
        </section>

        {user.role === "student" && (
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h2><PlusCircle size={19} /> Report a problem</h2>
                <p className="muted">Share enough detail so the college team can help.</p>
              </div>
            </div>
            <form className="complaint-form" onSubmit={submitComplaint}>
              <label>
                Issue title
                <input required maxLength="100" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Projector not working" />
              </label>
              <div className="form-row">
                <label>
                  Category
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label>
                  Location <span className="optional">(optional)</span>
                  <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Block A, Room 204" />
                </label>
              </div>
              <label>
                Description
                <textarea required rows="4" maxLength="2000" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Explain what happened..." />
              </label>
              <button className="primary" disabled={loading}>
                {loading ? "Submitting..." : "Submit complaint"}
              </button>
            </form>
          </section>
        )}

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2><ClipboardList size={19} /> {user.role === "admin" ? "All complaints" : "My complaints"}</h2>
              <p className="muted">{complaints.length} report(s) found</p>
            </div>
          </div>

          {complaints.length === 0 ? (
            <div className="empty">
              <GraduationCap size={34} />
              <strong>No complaints yet</strong>
              <span>Submitted campus issues will appear here.</span>
            </div>
          ) : (
            <div className="complaint-list">
              {complaints.map(c => (
                <article className="complaint" key={c._id}>
                  <div className="complaint-top">
                    <div>
                      <span className="category">{c.category}</span>
                      <h3>{c.title}</h3>
                    </div>
                    <span className={`status ${c.status.toLowerCase().replace(" ", "-")}`}>{c.status}</span>
                  </div>

                  <p className="description">{c.description}</p>

                  <div className="meta">
                    <span>{c.location || "Location not provided"}</span>
                    <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    {user.role === "admin" && <span>By {c.student?.name || "Student"}</span>}
                  </div>

                  {c.adminNote && (
                    <p className="admin-note">
                      <strong>Admin note:</strong> {c.adminNote}
                    </p>
                  )}

                  {/* Complaint Tracking Timeline */}
                  <div className="timeline">
                    <h4>Complaint Tracking Timeline</h4>
                    {c.history?.length > 0 ? (
                      c.history.map((item, index) => (
                        <div className="timeline-item" key={index}>
                          <div className="timeline-dot"></div>
                          <div>
                            <strong>{item.status}</strong>
                            <p>{item.note}</p>
                            <small>{new Date(item.updatedAt).toLocaleString()}</small>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="muted">No timeline updates available yet.</p>
                    )}
                  </div>

                  {user.role === "admin" && (
                    <AdminControls complaint={c} onSave={updateStatus} />
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <footer>CampusCare · Helping campuses respond better</footer>
      </main>
    </div>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div className="stat-card">
      {icon && <span className="stat-icon">{icon}</span>}
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function AdminControls({ complaint, onSave }) {
  const [status, setStatus] = useState(complaint.status);
  const [note, setNote] = useState(complaint.adminNote || "");

  return (
    <div className="admin-controls">
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
      <input value={note} onChange={e => setNote(e.target.value)} placeholder="Optional update for student" />
      <button className="secondary" onClick={() => onSave(complaint._id, status, note)}>
        Save update
      </button>
    </div>
  );
}

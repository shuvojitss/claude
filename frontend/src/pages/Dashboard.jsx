import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const username = localStorage.getItem("username") || "User";

// ── Pages ─────────────────────────────────────────────────
function Overview() {
  return (
    <div className="page">
      <h2>Overview</h2>
      <p className="page-sub">Here's a summary of your activity.</p>
      <div className="cards">
        {[
          { label: "Total Users",    value: "1,024" },
          { label: "Active Sessions",value: "38"    },
          { label: "Uptime",         value: "99.9%" },
        ].map(c => (
          <div key={c.label} className="stat-card">
            <span className="stat-val">{c.value}</span>
            <span className="stat-lbl">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div className="page">
      <h2>Settings</h2>
      <p className="page-sub">Manage your account preferences.</p>
      <div className="settings-box">
        <div className="setting-row">
          <div>
            <p className="setting-title">Display Name</p>
            <p className="setting-desc">How your name appears across the app.</p>
          </div>
          <input defaultValue={username} style={{ maxWidth: 200 }} />
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Email Notifications</p>
            <p className="setting-desc">Receive updates and alerts via email.</p>
          </div>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="slider" />
          </label>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Dark Mode</p>
            <p className="setting-desc">App always uses dark theme.</p>
          </div>
          <label className="toggle">
            <input type="checkbox" defaultChecked disabled />
            <span className="slider" />
          </label>
        </div>
      </div>
    </div>
  );
}

// ── Layout ────────────────────────────────────────────────
const NAV = [
  { id: "overview",  label: "Overview",  icon: "◎" },
  { id: "settings",  label: "Settings",  icon: "⚙" },
];

export default function Dashboard() {
  const [active, setActive] = useState("overview");
  const nav = useNavigate();

  const logout = () => {
    localStorage.clear();
    nav("/login");
  };

  return (
    <div className="dash">
      {/* Sidebar */}
      <aside className="sidebar">
        <span className="logo">◆ Appify</span>
        <nav className="side-nav">
          {NAV.map(n => (
            <button
              key={n.id}
              className={`nav-item ${active === n.id ? "active" : ""}`}
              onClick={() => setActive(n.id)}
            >
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="main">
        <header className="topbar">
          <div>
            <p className="greeting">Hello, <strong>{username}</strong> 👋</p>
          </div>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </header>

        <div className="content">
          {active === "overview" && <Overview />}
          {active === "settings" && <Settings />}
        </div>
      </div>
    </div>
  );
}

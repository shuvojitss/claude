import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  const nav = useNavigate();
  return (
    <div className="landing">
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      <nav className="land-nav">
        <span className="logo">◆ Appify</span>
      </nav>

      <main className="land-hero">
        <p className="eyebrow">Welcome to Appify</p>
        <h1>Build something<br /><span className="grad">extraordinary.</span></h1>
        <p className="subtitle">
          A minimal, full-stack starter with React&nbsp;+&nbsp;FastAPI.<br />
          Sign in and explore your dashboard.
        </p>
        <button className="cta" onClick={() => nav("/login")}>
          Get Started →
        </button>
      </main>
    </div>
  );
}

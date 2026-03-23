import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const API = "https://my-app-backend-dnbq.onrender.com";

export default function Login() {
  const nav = useNavigate();
  const [tab,      setTab]      = useState("login");   // "login" | "register"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res  = await fetch(`${API}/${tab}`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Something went wrong");

      if (tab === "register") {
        setTab("login");
        setError(""); 
        alert("Account created! Please log in.");
      } else {
        localStorage.setItem("token",    data.token);
        localStorage.setItem("username", data.username);
        nav("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <span className="logo">◆ Appify</span>
        <h2>{tab === "login" ? "Welcome back" : "Create account"}</h2>
        <p className="sub">{tab === "login" ? "Sign in to your account" : "Register a new account"}</p>

        <div className="tabs">
          <button className={tab === "login"    ? "active" : ""} onClick={() => { setTab("login");    setError(""); }}>Login</button>
          <button className={tab === "register" ? "active" : ""} onClick={() => { setTab("register"); setError(""); }}>Register</button>
        </div>

        <form onSubmit={submit}>
          <label>Username</label>
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="e.g. demo" required />

          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />

          {error && <p className="err">{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Please wait…" : tab === "login" ? "Sign In" : "Register"}
          </button>
        </form>

        {tab === "login" && (
          <p className="hint">Demo credentials: <strong>demo</strong> / <strong>demo123</strong></p>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import "./Auth.css";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("portfolio_users")) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem("portfolio_users", JSON.stringify(users));
}

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = getUsers();

    if (!form.username.trim() || !form.password.trim()) {
      return setError("Please fill in all fields.");
    }

    if (mode === "register") {
      const exists = users.find((u) => u.username === form.username);
      if (exists) return setError("Username already exists.");
      saveUsers([...users, { username: form.username, password: form.password }]);
      onAuth();
    } else {
      const match = users.find(
        (u) => u.username === form.username && u.password === form.password
      );
      if (!match) return setError("Invalid username or password.");
      onAuth();
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-name">Bruno Soto</h1>
          <p className="auth-sub">Portfolio {new Date().getFullYear()}</p>
        </div>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${mode === "login" ? "auth-tab-active" : ""}`}
            onClick={() => { setMode("login"); setError(""); }}
          >
            Sign In
          </button>
          <button
            className={`auth-tab ${mode === "register" ? "auth-tab-active" : ""}`}
            onClick={() => { setMode("register"); setError(""); }}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label>Username</label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => set("username", e.target.value)}
              placeholder="Enter your username"
            />
          </div>
          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-btn">
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        {mode === "login" && (
          <p className="auth-hint">
            Don't have an account?{" "}
            <span onClick={() => { setMode("register"); setError(""); }}>
              Register here
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
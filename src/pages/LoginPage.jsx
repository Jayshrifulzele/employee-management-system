import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        credentials: "include", // cookie send and receive then refreshToken cookies save
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),  // short form
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      navigate(data.role === "employee" ? "/profile" : "/");
      } catch (err) {
      setError(err.message);
      } finally {
      setLoading(false);
    }
  };

  // linkStyle: breadcrumb style
  const linkStyle = (name) =>
    role === name
      ? "btn btn-link p-0 fw-bold"
      : "btn btn-link p-0 text-secondary text-decoration-none";

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center fs-5">
            <li className="breadcrumb-item">
              <button type="button" className={linkStyle("admin")} onClick={() => setRole("admin")}>
                Admin
              </button>
            </li>
            <li className="breadcrumb-item">
              <button type="button" className={linkStyle("employee")} onClick={() => setRole("employee")}>
                Employee
              </button>
            </li>
          </ol>
        </nav>

        <h2 className="text-center mb-2">
          {role === "admin" ? "Admin Login" : "Employee Login"}
        </h2>
        <p className="text-center text-muted mb-4">Welcome back! Please login.</p>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
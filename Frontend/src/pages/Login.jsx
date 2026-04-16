import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!form.email.trim() || !form.password.trim()) {
      return setError("Email and password are required.");
    }

    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Unable to sign in.");
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Sign in</h1>
        <p>Welcome back! Enter your credentials to access your task dashboard.</p>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="form-control"
            placeholder="Email"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="form-control"
            placeholder="••••••••"
          />
        </div>
        {error && <div className="form-error">{error}</div>}
        <button className="button button-primary" onClick={handleLogin}>
          Sign In
        </button>
        <p className="form-hint">
          Don’t have an account? <Link to="/register">Create account</Link>
        </p>
      </div>
    </section>
  );
}
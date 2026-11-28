import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api, { errMsg } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Notice from "../components/Notice";
import { dashboardPath } from "../utils";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", form);
      login(data);
      navigate(location.state?.from || dashboardPath(data.role), { replace: true });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container page narrow">
      <h1>Log in</h1>
      <form className="panel stack" onSubmit={submit}>
        <Notice>{error}</Notice>
        <label className="field">
          Email
          <input type="email" required autoComplete="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="field">
          Password
          <input type="password" required autoComplete="current-password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button className="btn btn-primary" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
        <p className="small muted">No account yet? <Link to="/register" className="text-link">Create one</Link></p>
      </form>

      <details className="demo">
        <summary>Demo accounts</summary>
        <p className="small">Student: student@demo.com / student123</p>
        <p className="small">Recruiter: recruiter@demo.com / recruiter123</p>
        <p className="small">Admin: admin@portal.com / admin123</p>
      </details>
    </div>
  );
}

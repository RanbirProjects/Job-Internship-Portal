import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api, { errMsg } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Notice from "../components/Notice";
import { dashboardPath } from "../utils";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: params.get("role") === "RECRUITER" ? "RECRUITER" : "STUDENT",
    companyName: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/auth/register", form);
      login(data);
      navigate(dashboardPath(data.role), { replace: true });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container page narrow">
      <h1>Create your account</h1>
      <form className="panel stack" onSubmit={submit}>
        <Notice>{error}</Notice>

        <div className="segmented" role="group" aria-label="Account type">
          <button type="button" aria-pressed={form.role === "STUDENT"} onClick={() => setForm({ ...form, role: "STUDENT" })}>
            I’m a student
          </button>
          <button type="button" aria-pressed={form.role === "RECRUITER"} onClick={() => setForm({ ...form, role: "RECRUITER" })}>
            I’m hiring
          </button>
        </div>

        <label className="field">
          Full name
          <input required value={form.name} onChange={set("name")} autoComplete="name" />
        </label>
        {form.role === "RECRUITER" && (
          <label className="field">
            Company name
            <input required value={form.companyName} onChange={set("companyName")} autoComplete="organization" />
          </label>
        )}
        <label className="field">
          Email
          <input type="email" required value={form.email} onChange={set("email")} autoComplete="email" />
        </label>
        <label className="field">
          Password
          <input type="password" required minLength={6} value={form.password} onChange={set("password")}
            autoComplete="new-password" />
          <span className="hint">At least 6 characters</span>
        </label>
        <button className="btn btn-primary" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
        <p className="small muted">Already registered? <Link to="/login" className="text-link">Log in</Link></p>
      </form>
    </div>
  );
}

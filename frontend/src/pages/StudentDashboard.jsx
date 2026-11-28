import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Notice from "../components/Notice";
import Empty from "../components/Empty";
import StatusBadge from "../components/StatusBadge";
import StatusTracker from "../components/StatusTracker";
import { fmtDate, typeLabel } from "../utils";

export default function StudentDashboard() {
  const { user, updateName } = useAuth();
  const [tab, setTab] = useState("applications");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/applications/my").then((r) => setApplications(r.data)).catch((e) => setError(errMsg(e))).finally(() => setLoading(false));
    api.get("/students/profile").then((r) => setProfile(r.data)).catch((e) => setError(errMsg(e)));
  }, []);

  const setField = (key) => (e) => setProfile({ ...profile, [key]: e.target.value });

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved("");
    try {
      const { data } = await api.put("/students/profile", profile);
      setProfile(data);
      updateName(data.name);
      setSaved("Profile saved");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  const counts = applications.reduce((acc, a) => ({ ...acc, [a.status]: (acc[a.status] || 0) + 1 }), {});

  return (
    <div className="container page">
      <h1>Hello, {user.name.split(" ")[0]}</h1>
      <p className="muted">
        {applications.length} {applications.length === 1 ? "application" : "applications"} sent
        {counts.SHORTLISTED ? `, ${counts.SHORTLISTED} shortlisted` : ""}
        {counts.SELECTED ? `, ${counts.SELECTED} selected` : ""}.
      </p>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "applications"} onClick={() => setTab("applications")}>My applications</button>
        <button role="tab" aria-selected={tab === "profile"} onClick={() => setTab("profile")}>My profile</button>
      </div>

      <Notice>{error}</Notice>

      {tab === "applications" && (
        loading ? <p className="muted">Loading applications…</p> :
        applications.length === 0 ? (
          <Empty title="You haven’t applied anywhere yet">
            <Link to="/jobs" className="text-link">Browse listings</Link> and apply to your first role.
          </Empty>
        ) : (
          <div className="stack">
            {applications.map((a) => (
              <article key={a.id} className="panel app-card">
                <div className="app-card-head">
                  <div>
                    <h3><Link to={`/jobs/${a.jobId}`}>{a.jobTitle}</Link></h3>
                    <p className="muted small">{a.companyName}, {typeLabel(a.jobType)}, applied {fmtDate(a.appliedAt)}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
                <StatusTracker status={a.status} />
              </article>
            ))}
          </div>
        )
      )}

      {tab === "profile" && profile && (
        <form className="panel stack" onSubmit={saveProfile}>
          <p className="muted small">Recruiters see this information when you apply.</p>
          <Notice kind="success">{saved}</Notice>
          <div className="form-grid">
            <label className="field">Full name<input required value={profile.name || ""} onChange={setField("name")} /></label>
            <label className="field">Email<input value={profile.email} disabled /></label>
            <label className="field">Phone<input value={profile.phone || ""} onChange={setField("phone")} inputMode="tel" /></label>
            <label className="field">Resume link<input type="url" value={profile.resumeUrl || ""} onChange={setField("resumeUrl")} placeholder="https://drive.google.com/…" /></label>
          </div>
          <label className="field">Education<input value={profile.education || ""} onChange={setField("education")} placeholder="B.E. Computer Science, 2026" /></label>
          <label className="field">Skills<input value={profile.skills || ""} onChange={setField("skills")} placeholder="Java, Spring Boot, React, MySQL" /><span className="hint">Separate skills with commas</span></label>
          <label className="field">About you<textarea rows={4} value={profile.about || ""} onChange={setField("about")} maxLength={2000} /></label>
          <div><button className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save profile"}</button></div>
        </form>
      )}
    </div>
  );
}

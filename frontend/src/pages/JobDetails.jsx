import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import api, { errMsg } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Notice from "../components/Notice";
import StatusBadge from "../components/StatusBadge";
import { deadlineText, fmtDate, typeLabel, daysLeft } from "../utils";

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const location = useLocation();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [application, setApplication] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setLoading(true);
    api
      .get(`/jobs/${id}`)
      .then((res) => setJob(res.data))
      .catch((e) => setError(errMsg(e)))
      .finally(() => setLoading(false));
  }, [id]);

  // Has this student already applied?
  useEffect(() => {
    if (user?.role !== "STUDENT") return;
    api
      .get("/applications/my")
      .then((res) => setApplication(res.data.find((a) => a.jobId === Number(id)) || null))
      .catch(() => {});
  }, [id, user]);

  const apply = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await api.post(`/applications/${id}`, { coverLetter });
      setApplication(res.data);
      setMessage("Application sent. You can follow its status from your dashboard.");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div className="container page"><p className="muted">Loading listing…</p></div>;
  if (!job) {
    return (
      <div className="container page narrow">
        <Notice>{error || "Listing not found"}</Notice>
        <Link to="/jobs" className="text-link">Back to listings</Link>
      </div>
    );
  }

  const expired = job.deadline && daysLeft(job.deadline) < 0;
  const closed = job.status === "CLOSED" || expired;
  const intern = job.type === "INTERNSHIP";

  return (
    <div className="container page detail">
      <article>
        <Link to="/jobs" className="text-link">All listings</Link>
        <div className="detail-head">
          <span className="logo-block lg" aria-hidden="true">{job.companyName?.[0]?.toUpperCase()}</span>
          <div>
            <h1>{job.title}</h1>
            <p className="muted">{job.companyName}</p>
          </div>
        </div>

        <dl className="facts">
          <div><dt>Type</dt><dd><span className={`badge ${intern ? "badge-intern" : "badge-job"}`}>{typeLabel(job.type)}</span></dd></div>
          <div><dt>Location</dt><dd>{job.location}</dd></div>
          {job.salary && <div><dt>{intern ? "Stipend" : "Salary"}</dt><dd>{job.salary}</dd></div>}
          <div><dt>Apply by</dt><dd>{job.deadline ? `${fmtDate(job.deadline)} (${deadlineText(job.deadline)})` : "Open until filled"}</dd></div>
        </dl>

        <h2>About the role</h2>
        <p className="prose">{job.description}</p>
      </article>

      <aside className="panel apply-panel">
        {application ? (
          <>
            <h2>You applied</h2>
            <p className="muted small">Sent on {fmtDate(application.appliedAt)}</p>
            <p><StatusBadge status={application.status} /></p>
            <Notice kind="success">{message}</Notice>
            <Link to="/student" className="btn btn-ghost">View my applications</Link>
          </>
        ) : closed ? (
          <>
            <h2>Applications closed</h2>
            <p className="muted">This listing is no longer accepting applications.</p>
          </>
        ) : !user ? (
          <>
            <h2>Apply for this role</h2>
            <p className="muted">Log in as a student to send your application.</p>
            <Link to="/login" state={{ from: location.pathname }} className="btn btn-primary">Log in to apply</Link>
            <p className="small muted">New here? <Link to="/register" className="text-link">Create a student account</Link></p>
          </>
        ) : user.role !== "STUDENT" ? (
          <>
            <h2>Recruiter view</h2>
            <p className="muted">Only student accounts can apply to listings.</p>
          </>
        ) : (
          <form onSubmit={apply}>
            <h2>Apply for this role</h2>
            <Notice>{error}</Notice>
            <label className="field">
              Cover letter (optional)
              <textarea
                rows={6}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                maxLength={2000}
                placeholder="Tell the recruiter why you are a good fit."
              />
            </label>
            <p className="small muted">Your profile, skills and resume link are shared with the recruiter.</p>
            <button className="btn btn-primary" disabled={sending}>{sending ? "Sending…" : "Send application"}</button>
          </form>
        )}
      </aside>
    </div>
  );
}

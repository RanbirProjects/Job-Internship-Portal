import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Notice from "../components/Notice";
import Empty from "../components/Empty";
import StatusBadge from "../components/StatusBadge";
import { fmtDate, typeLabel } from "../utils";

const EMPTY_JOB = { title: "", description: "", location: "", salary: "", type: "JOB", deadline: "" };
const STATUSES = ["APPLIED", "SHORTLISTED", "SELECTED", "REJECTED"];
const STATUS_TEXT = { APPLIED: "Applied", SHORTLISTED: "Shortlisted", SELECTED: "Selected", REJECTED: "Not selected" };

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState("listings");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState(null);
  const [jobForm, setJobForm] = useState(EMPTY_JOB);
  const [editingId, setEditingId] = useState(null);
  const [filterJob, setFilterJob] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const flash = (msg) => { setNotice(msg); setTimeout(() => setNotice(""), 3500); };

  const loadJobs = useCallback(() => api.get("/jobs/mine").then((r) => setJobs(r.data)), []);
  const loadApplications = useCallback(() => api.get("/applications/received").then((r) => setApplications(r.data)), []);

  useEffect(() => {
    Promise.all([loadJobs(), loadApplications(), api.get("/recruiter/company").then((r) => setCompany(r.data))])
      .catch((e) => setError(errMsg(e)));
  }, [loadJobs, loadApplications]);

  const run = async (fn, successMsg) => {
    setError("");
    try {
      await fn();
      if (successMsg) flash(successMsg);
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const startEdit = (job) => {
    setEditingId(job.id);
    setJobForm({
      title: job.title, description: job.description, location: job.location,
      salary: job.salary || "", type: job.type, deadline: job.deadline || "",
    });
    setTab("post");
  };

  const resetForm = () => { setEditingId(null); setJobForm(EMPTY_JOB); };

  const submitJob = async (e) => {
    e.preventDefault();
    setBusy(true);
    await run(async () => {
      const payload = { ...jobForm, deadline: jobForm.deadline || null };
      if (editingId) await api.put(`/jobs/${editingId}`, payload);
      else await api.post("/jobs", payload);
      await loadJobs();
      resetForm();
      setTab("listings");
    }, editingId ? "Listing updated" : "Listing published");
    setBusy(false);
  };

  const toggleStatus = (job) =>
    run(async () => {
      await api.put(`/jobs/${job.id}/status`, { status: job.status === "OPEN" ? "CLOSED" : "OPEN" });
      await loadJobs();
    }, job.status === "OPEN" ? "Listing closed" : "Listing reopened");

  const removeJob = (job) => {
    if (!window.confirm(`Delete "${job.title}" and all its applications? This cannot be undone.`)) return;
    run(async () => {
      await api.delete(`/jobs/${job.id}`);
      await Promise.all([loadJobs(), loadApplications()]);
    }, "Listing deleted");
  };

  const changeStatus = (app, status) =>
    run(async () => {
      const { data } = await api.put(`/applications/${app.id}/status`, { status });
      setApplications((list) => list.map((a) => (a.id === data.id ? data : a)));
    }, `${app.studentName} marked as ${STATUS_TEXT[status].toLowerCase()}`);

  const saveCompany = async (e) => {
    e.preventDefault();
    setBusy(true);
    await run(async () => {
      const { data } = await api.put("/recruiter/company", company);
      setCompany(data);
      await loadJobs();
    }, "Company profile saved");
    setBusy(false);
  };

  const setJob = (key) => (e) => setJobForm({ ...jobForm, [key]: e.target.value });
  const visibleApps = filterJob ? applications.filter((a) => String(a.jobId) === filterJob) : applications;

  return (
    <div className="container page">
      <h1>{company?.name || "Recruiter dashboard"}</h1>
      <p className="muted">Signed in as {user.name}</p>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "listings"} onClick={() => setTab("listings")}>My listings ({jobs.length})</button>
        <button role="tab" aria-selected={tab === "applicants"} onClick={() => setTab("applicants")}>Applicants ({applications.length})</button>
        <button role="tab" aria-selected={tab === "post"} onClick={() => setTab("post")}>{editingId ? "Edit listing" : "Post a listing"}</button>
        <button role="tab" aria-selected={tab === "company"} onClick={() => setTab("company")}>Company</button>
      </div>

      <Notice>{error}</Notice>
      <Notice kind="success">{notice}</Notice>

      {tab === "listings" && (
        jobs.length === 0 ? (
          <Empty title="No listings yet">
            <button className="text-link" onClick={() => setTab("post")}>Post your first role</button> to start receiving applications.
          </Empty>
        ) : (
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Role</th><th>Type</th><th>Deadline</th><th>Applicants</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td><Link to={`/jobs/${job.id}`}>{job.title}</Link><br /><span className="muted small">{job.location}</span></td>
                    <td>{typeLabel(job.type)}</td>
                    <td>{job.deadline ? fmtDate(job.deadline) : "None"}</td>
                    <td>
                      <button className="text-link" onClick={() => { setFilterJob(String(job.id)); setTab("applicants"); }}>
                        {job.applicantCount}
                      </button>
                    </td>
                    <td><StatusBadge status={job.status} /></td>
                    <td className="actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => startEdit(job)}>Edit</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => toggleStatus(job)}>{job.status === "OPEN" ? "Close" : "Reopen"}</button>
                      <button className="btn btn-danger btn-sm" onClick={() => removeJob(job)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}

      {tab === "applicants" && (
        <>
          <label className="field inline">
            Show applicants for
            <select value={filterJob} onChange={(e) => setFilterJob(e.target.value)}>
              <option value="">All listings</option>
              {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
            </select>
          </label>
          {visibleApps.length === 0 ? (
            <Empty title="No applicants yet">Applications will appear here as students apply.</Empty>
          ) : (
            <div className="stack">
              {visibleApps.map((a) => (
                <article key={a.id} className="panel applicant">
                  <div className="applicant-head">
                    <div>
                      <h3>{a.studentName}</h3>
                      <p className="muted small">{a.studentEmail}{a.studentPhone ? `, ${a.studentPhone}` : ""}</p>
                      <p className="small">Applied for <strong>{a.jobTitle}</strong> on {fmtDate(a.appliedAt)}</p>
                    </div>
                    <label className="field inline">
                      Status
                      <select value={a.status} onChange={(e) => changeStatus(a, e.target.value)}>
                        {STATUSES.map((s) => <option key={s} value={s}>{STATUS_TEXT[s]}</option>)}
                      </select>
                    </label>
                  </div>
                  <dl className="facts compact">
                    {a.studentEducation && <div><dt>Education</dt><dd>{a.studentEducation}</dd></div>}
                    {a.studentSkills && <div><dt>Skills</dt><dd>{a.studentSkills}</dd></div>}
                    {a.resumeUrl && <div><dt>Resume</dt><dd><a href={a.resumeUrl} target="_blank" rel="noreferrer" className="text-link">Open resume</a></dd></div>}
                  </dl>
                  {a.coverLetter && (
                    <details>
                      <summary>Cover letter</summary>
                      <p className="prose">{a.coverLetter}</p>
                    </details>
                  )}
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "post" && (
        <form className="panel stack" onSubmit={submitJob}>
          <div className="form-grid">
            <label className="field">Title<input required value={jobForm.title} onChange={setJob("title")} placeholder="Java Backend Intern" /></label>
            <label className="field">Type
              <select value={jobForm.type} onChange={setJob("type")}>
                <option value="JOB">Job</option>
                <option value="INTERNSHIP">Internship</option>
              </select>
            </label>
            <label className="field">Location<input required value={jobForm.location} onChange={setJob("location")} placeholder="Bengaluru or Remote" /></label>
            <label className="field">{jobForm.type === "JOB" ? "Salary" : "Stipend"}<input value={jobForm.salary} onChange={setJob("salary")} placeholder="₹25,000 / month" /></label>
            <label className="field">Application deadline<input type="date" value={jobForm.deadline} onChange={setJob("deadline")} /></label>
          </div>
          <label className="field">Description<textarea required rows={8} value={jobForm.description} onChange={setJob("description")} placeholder="What will the person work on? What skills do they need?" /></label>
          <div className="row-gap">
            <button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : editingId ? "Save changes" : "Publish listing"}</button>
            {editingId && <button type="button" className="btn btn-ghost" onClick={() => { resetForm(); setTab("listings"); }}>Cancel</button>}
          </div>
        </form>
      )}

      {tab === "company" && company && (
        <form className="panel stack" onSubmit={saveCompany}>
          <label className="field">Company name<input required value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} /></label>
          <label className="field">Website<input type="url" value={company.website || ""} onChange={(e) => setCompany({ ...company, website: e.target.value })} placeholder="https://" /></label>
          <label className="field">About the company<textarea rows={4} value={company.description || ""} onChange={(e) => setCompany({ ...company, description: e.target.value })} /></label>
          <div><button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save company"}</button></div>
        </form>
      )}
    </div>
  );
}

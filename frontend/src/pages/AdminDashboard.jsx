import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api/client";
import Notice from "../components/Notice";
import StatusBadge from "../components/StatusBadge";
import { fmtDate, statusLabel, typeLabel } from "../utils";

export default function AdminDashboard() {
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  const load = () =>
    Promise.all([
      api.get("/admin/stats").then((r) => setStats(r.data)),
      api.get("/admin/users").then((r) => setUsers(r.data)),
      api.get("/admin/jobs").then((r) => setJobs(r.data)),
    ]).catch((e) => setError(errMsg(e)));

  useEffect(() => { load(); }, []);

  const toggleUser = async (u) => {
    setError("");
    try {
      const { data } = await api.put(`/admin/users/${u.id}/toggle`);
      setUsers((list) => list.map((x) => (x.id === data.id ? data : x)));
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const removeJob = async (job) => {
    if (!window.confirm(`Delete "${job.title}" and all its applications?`)) return;
    setError("");
    try {
      await api.delete(`/jobs/${job.id}`);
      await load();
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const figures = stats && [
    ["Users", stats.totalUsers],
    ["Students", stats.students],
    ["Recruiters", stats.recruiters],
    ["Jobs", stats.jobs],
    ["Internships", stats.internships],
    ["Open listings", stats.openListings],
    ["Applications", stats.applications],
  ];

  return (
    <div className="container page">
      <h1>Admin dashboard</h1>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "overview"} onClick={() => setTab("overview")}>Overview</button>
        <button role="tab" aria-selected={tab === "users"} onClick={() => setTab("users")}>Users ({users.length})</button>
        <button role="tab" aria-selected={tab === "listings"} onClick={() => setTab("listings")}>Listings ({jobs.length})</button>
      </div>

      <Notice>{error}</Notice>

      {tab === "overview" && stats && (
        <>
          <dl className="figures">
            {figures.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <h2>Applications by status</h2>
          <div className="bars">
            {Object.entries(stats.applicationsByStatus).map(([status, count]) => {
              const pct = stats.applications ? Math.round((count / stats.applications) * 100) : 0;
              return (
                <div key={status} className="bar-row">
                  <span>{statusLabel(status)}</span>
                  <span className="bar"><span style={{ width: `${pct}%` }} /></span>
                  <span className="muted small">{count}</span>
                </div>
              );
            })}
          </div>
        </>
      )}

      {tab === "users" && (
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Account</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role.charAt(0) + u.role.slice(1).toLowerCase()}</td>
                  <td>{fmtDate(u.createdAt)}</td>
                  <td><span className={`badge ${u.enabled ? "badge-ok" : "badge-bad"}`}>{u.enabled ? "Active" : "Disabled"}</span></td>
                  <td className="actions">
                    {u.role !== "ADMIN" && (
                      <button className="btn btn-ghost btn-sm" onClick={() => toggleUser(u)}>{u.enabled ? "Disable" : "Enable"}</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "listings" && (
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Role</th><th>Company</th><th>Type</th><th>Applicants</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j.id}>
                  <td><Link to={`/jobs/${j.id}`}>{j.title}</Link></td>
                  <td>{j.companyName}</td>
                  <td>{typeLabel(j.type)}</td>
                  <td>{j.applicantCount}</td>
                  <td><StatusBadge status={j.status} /></td>
                  <td className="actions"><button className="btn btn-danger btn-sm" onClick={() => removeJob(j)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

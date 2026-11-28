import { Link } from "react-router-dom";
import { typeLabel, deadlineText, fmtDate } from "../utils";

export default function JobRow({ job }) {
  const intern = job.type === "INTERNSHIP";
  return (
    <Link to={`/jobs/${job.id}`} className={`job-row ${intern ? "is-intern" : "is-job"}`}>
      <span className="logo-block" aria-hidden="true">{job.companyName?.[0]?.toUpperCase()}</span>
      <div className="job-main">
        <h3>{job.title}</h3>
        <p className="muted">{job.companyName}</p>
      </div>
      <ul className="job-meta">
        <li>{job.location}</li>
        {job.salary && <li>{job.salary}</li>}
        <li>Posted {fmtDate(job.createdAt)}</li>
      </ul>
      <div className="job-side">
        <span className={`badge ${intern ? "badge-intern" : "badge-job"}`}>{typeLabel(job.type)}</span>
        <span className="small muted">{deadlineText(job.deadline)}</span>
      </div>
    </Link>
  );
}

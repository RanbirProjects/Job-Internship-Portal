import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import JobRow from "../components/JobRow";
import Empty from "../components/Empty";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [type, setType] = useState("INTERNSHIP");
  const [location, setLocation] = useState("");
  const [keyword, setKeyword] = useState("");
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/jobs", { params: { size: 6 } })
      .then((res) => setLatest(res.data.content))
      .catch(() => setLatest([]))
      .finally(() => setLoading(false));
  }, []);

  const search = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (type) p.set("type", type);
    if (location.trim()) p.set("location", location.trim());
    if (keyword.trim()) p.set("keyword", keyword.trim());
    navigate(`/jobs?${p.toString()}`);
  };

  return (
    <>
      <section className="hero">
        <div className="container">
          <form className="sentence" onSubmit={search}>
            <h1>
              I’m looking for
              <label className="slot">
                <span className="sr-only">Type of role</span>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="">a job or internship</option>
                  <option value="INTERNSHIP">an internship</option>
                  <option value="JOB">a job</option>
                </select>
              </label>
              in
              <label className="slot">
                <span className="sr-only">City</span>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="any city"
                  size={9}
                />
              </label>
              working with
              <label className="slot">
                <span className="sr-only">Skill or keyword</span>
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Java, React, design"
                  size={16}
                />
              </label>
            </h1>
            <button type="submit" className="btn btn-primary btn-lg">Show matching roles</button>
          </form>
        </div>
      </section>

      <section className="container page">
        <div className="section-head">
          <h2>Newest listings</h2>
          <Link to="/jobs" className="text-link">See all listings</Link>
        </div>
        {loading ? (
          <p className="muted">Loading listings…</p>
        ) : latest.length === 0 ? (
          <Empty title="No open listings yet">Recruiters can post the first role from their dashboard.</Empty>
        ) : (
          <div className="job-list">{latest.map((job) => <JobRow key={job.id} job={job} />)}</div>
        )}
      </section>

      {(!user || user.role === "RECRUITER") && (
        <section className="container">
          <div className="band">
            <div>
              <h2>Hiring this season?</h2>
              <p className="muted">Post a role, read applications and move candidates from applied to selected in one place.</p>
            </div>
            <Link to={user ? "/recruiter" : "/register?role=RECRUITER"} className="btn btn-primary">
              {user ? "Open recruiter dashboard" : "Post a role"}
            </Link>
          </div>
        </section>
      )}
    </>
  );
}

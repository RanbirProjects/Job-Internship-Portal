import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api, { errMsg } from "../api/client";
import JobRow from "../components/JobRow";
import Empty from "../components/Empty";
import Notice from "../components/Notice";

const TYPES = [
  { value: "", label: "All" },
  { value: "JOB", label: "Jobs" },
  { value: "INTERNSHIP", label: "Internships" },
];

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const type = params.get("type") || "";
  const keyword = params.get("keyword") || "";
  const location = params.get("location") || "";
  const page = parseInt(params.get("page") || "0", 10);

  const [form, setForm] = useState({ keyword, location });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => setForm({ keyword, location }), [keyword, location]);

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get("/jobs", {
        params: {
          type: type || undefined,
          keyword: keyword || undefined,
          location: location || undefined,
          page,
          size: 8,
        },
      })
      .then((res) => setData(res.data))
      .catch((e) => setError(errMsg(e)))
      .finally(() => setLoading(false));
  }, [type, keyword, location, page]);

  // Update URL params; any filter change resets to the first page
  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!("page" in changes)) next.delete("page");
    setParams(next);
  };

  const submit = (e) => {
    e.preventDefault();
    update({ keyword: form.keyword.trim(), location: form.location.trim() });
  };

  const hasFilters = type || keyword || location;

  return (
    <div className="container page">
      <h1>Browse listings</h1>

      <form className="filters" onSubmit={submit}>
        <label className="field grow">
          Keyword
          <input
            value={form.keyword}
            onChange={(e) => setForm({ ...form, keyword: e.target.value })}
            placeholder="Title, skill or company"
          />
        </label>
        <label className="field grow">
          City
          <input
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Bengaluru, Remote…"
          />
        </label>
        <button className="btn btn-primary" type="submit">Search</button>
      </form>

      <div className="toolbar">
        <div className="segmented" role="group" aria-label="Listing type">
          {TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={type === t.value}
              onClick={() => update({ type: t.value })}
            >
              {t.label}
            </button>
          ))}
        </div>
        {hasFilters && (
          <button className="text-link" onClick={() => setParams({})}>Clear filters</button>
        )}
      </div>

      <Notice>{error}</Notice>

      {loading ? (
        <p className="muted">Loading listings…</p>
      ) : data && data.content.length > 0 ? (
        <>
          <p className="muted small">
            {data.totalElements} {data.totalElements === 1 ? "listing" : "listings"} found
          </p>
          <div className="job-list">{data.content.map((job) => <JobRow key={job.id} job={job} />)}</div>
          {data.totalPages > 1 && (
            <nav className="pager" aria-label="Pagination">
              <button className="btn btn-ghost btn-sm" disabled={data.first} onClick={() => update({ page: page - 1 })}>
                Previous
              </button>
              <span className="muted small">Page {data.number + 1} of {data.totalPages}</span>
              <button className="btn btn-ghost btn-sm" disabled={data.last} onClick={() => update({ page: page + 1 })}>
                Next
              </button>
            </nav>
          )}
        </>
      ) : (
        !error && (
          <Empty title="No listings match">
            Try a broader keyword, a different city, or clear the filters.
          </Empty>
        )
      )}
    </div>
  );
}

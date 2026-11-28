import { statusLabel } from "../utils";

// Applied -> Shortlisted -> Selected (or Not selected)
export default function StatusTracker({ status }) {
  const flow = ["APPLIED", "SHORTLISTED", status === "REJECTED" ? "REJECTED" : "SELECTED"];
  const current = flow.indexOf(status);

  return (
    <ol className="tracker" aria-label={`Application status: ${statusLabel(status)}`}>
      {flow.map((step, i) => {
        const cls = [
          i < current ? "done" : "",
          i === current ? "current" : "",
          step === "REJECTED" ? "bad" : "",
          step === "SELECTED" && i === current ? "good" : "",
        ].join(" ");
        return (
          <li key={step} className={cls}>
            <span className="dot" aria-hidden="true" />
            {statusLabel(step)}
          </li>
        );
      })}
    </ol>
  );
}

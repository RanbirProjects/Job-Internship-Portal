import { statusLabel } from "../utils";

const tone = {
  APPLIED: "badge-info",
  SHORTLISTED: "badge-intern",
  SELECTED: "badge-ok",
  REJECTED: "badge-bad",
  OPEN: "badge-ok",
  CLOSED: "badge-muted",
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${tone[status] || "badge-muted"}`}>{statusLabel(status)}</span>;
}

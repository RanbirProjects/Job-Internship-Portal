export const typeLabel = (t) => (t === "INTERNSHIP" ? "Internship" : "Job");

export const statusLabel = (s) =>
  ({
    APPLIED: "Applied",
    SHORTLISTED: "Shortlisted",
    SELECTED: "Selected",
    REJECTED: "Not selected",
    OPEN: "Open",
    CLOSED: "Closed",
  }[s] || s);

export const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "";

export const daysLeft = (deadline) => {
  if (!deadline) return null;
  const end = new Date(`${deadline}T23:59:59`);
  return Math.ceil((end - new Date()) / 86400000);
};

export const deadlineText = (deadline) => {
  const d = daysLeft(deadline);
  if (d === null) return "No deadline";
  if (d < 0) return "Closed";
  if (d === 0) return "Closes today";
  if (d === 1) return "1 day left";
  return `${d} days left`;
};

export const dashboardPath = (role) =>
  ({ STUDENT: "/student", RECRUITER: "/recruiter", ADMIN: "/admin" }[role] || "/");

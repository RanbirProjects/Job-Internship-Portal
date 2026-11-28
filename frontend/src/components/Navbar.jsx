import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { dashboardPath } from "../utils";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Foothold home">
          <span className="brand-mark" aria-hidden="true" />
          Foothold
        </Link>

        <nav className="nav-links" aria-label="Main">
          <NavLink to="/jobs" end>Browse all</NavLink>
          <Link to="/jobs?type=INTERNSHIP">Internships</Link>
          <Link to="/jobs?type=JOB">Jobs</Link>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to={dashboardPath(user.role)} className="nav-user">{user.name}</Link>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Create account</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

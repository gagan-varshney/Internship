import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="site-navbar">
      <div className="brand">TaskFlow</div>
      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        {token && (
          <NavLink to="/dashboard">Dashboard</NavLink>
        )}
      </nav>
      <div className="nav-actions">
        {!token ? (
          <>
            <NavLink to="/login">Sign In</NavLink>
            <NavLink to="/register" className="button button-primary">
              Sign Up
            </NavLink>
          </>
        ) : (
          <button className="button button-ghost" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}

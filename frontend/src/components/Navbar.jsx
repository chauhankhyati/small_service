
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, UserRound, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const dashboardPath = user
    ? user.role === "admin"
      ? "/admin/dashboard"
      : user.role === "provider"
      ? "/provider/dashboard"
      : "/user/dashboard"
    : "/login";

  return (
    <header className="main-navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-symbol">S</span>
          <span className="logo-name">
            Service<span>Hub</span>
          </span>
        </Link>

        <nav className={`navbar-menu ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/user/categories" onClick={() => setMenuOpen(false)}>
            Categories
          </NavLink>

          <NavLink to="/user/services" onClick={() => setMenuOpen(false)}>
            Services
          </NavLink>

          <NavLink to="/user/providers" onClick={() => setMenuOpen(false)}>
            Providers
          </NavLink>

          {user && (
            <NavLink to={dashboardPath} onClick={() => setMenuOpen(false)}>
              Dashboard
            </NavLink>
          )}

          <div className="mobile-auth-links">
            {user ? (
              <button onClick={handleLogout} className="navbar-logout">
                <LogOut size={17} /> Logout
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}>Get Started</Link>
              </>
            )}
          </div>
        </nav>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link to={dashboardPath} className="navbar-user">
                <UserRound size={18} />
                <span>{user.name || "My Account"}</span>
              </Link>
              <button onClick={handleLogout} className="navbar-logout desktop-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-login">Login</Link>
              <Link to="/register" className="navbar-cta">
                Get Started <span>→</span>
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;

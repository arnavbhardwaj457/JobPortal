import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  LogOut,
  User,
  LayoutDashboard,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import { logoutUser } from "../../../redux/slices/authSlice";
import { toggleTheme, closeMobileMenu, toggleMobileMenu } from "../../../redux/slices/uiSlice";
import useAuth from "../../../hooks/useAuth";
import Avatar from "../../common/Avatar/Avatar";
import "./Navbar.css";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, isCandidate, isRecruiter } = useAuth();
  const { theme, mobileMenuOpen } = useSelector((state) => state.ui);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    setDropdownOpen(false);
    dispatch(closeMobileMenu());
    navigate("/");
  };

  const getDashboardLink = () => {
    if (isRecruiter) return "/recruiter/dashboard";
    if (user?.role === "admin") return "/admin/dashboard";
    return "/dashboard";
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => dispatch(closeMobileMenu())}>
          <Briefcase size={24} className="navbar-logo-icon" />
          <span className="navbar-logo-text">JobPortal</span>
        </Link>

        <div className="navbar-links">
          <Link to="/jobs" className="navbar-link">Jobs</Link>
          {isAuthenticated && isCandidate && (
            <Link to="/applications" className="navbar-link">Applications</Link>
          )}
          {isAuthenticated && isRecruiter && (
            <Link to="/recruiter/dashboard" className="navbar-link">Dashboard</Link>
          )}
        </div>

        <div className="navbar-actions">
          <button
            className="navbar-theme-btn"
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {isAuthenticated ? (
            <div className="navbar-user" ref={dropdownRef}>
              <button
                className="navbar-user-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <Avatar
                  src={user?.profileImage?.url}
                  name={user?.name}
                  size="sm"
                />
                <span className="navbar-user-name">{user?.name?.split(" ")[0]}</span>
                <ChevronDown size={16} className={`navbar-chevron ${dropdownOpen ? "rotated" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    className="navbar-dropdown"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="navbar-dropdown-header">
                      <p className="navbar-dropdown-name">{user?.name}</p>
                      <p className="navbar-dropdown-email">{user?.email}</p>
                    </div>
                    <div className="navbar-dropdown-divider" />
                    <Link
                      to={getDashboardLink()}
                      className="navbar-dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      className="navbar-dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <User size={18} />
                      Profile
                    </Link>
                    <div className="navbar-dropdown-divider" />
                    <button className="navbar-dropdown-item logout" onClick={handleLogout}>
                      <LogOut size={18} />
                      Log out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="navbar-auth-btns">
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign up</Link>
            </div>
          )}

          <button
            className="navbar-mobile-btn"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="navbar-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Link to="/jobs" className="navbar-mobile-link" onClick={() => dispatch(closeMobileMenu())}>
              Jobs
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardLink()}
                  className="navbar-mobile-link"
                  onClick={() => dispatch(closeMobileMenu())}
                >
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="navbar-mobile-link"
                  onClick={() => dispatch(closeMobileMenu())}
                >
                  Profile
                </Link>
                {isCandidate && (
                  <Link
                    to="/applications"
                    className="navbar-mobile-link"
                    onClick={() => dispatch(closeMobileMenu())}
                  >
                    Applications
                  </Link>
                )}
                <button className="navbar-mobile-link logout" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <div className="navbar-mobile-auth">
                <Link to="/login" className="btn btn-outline" onClick={() => dispatch(closeMobileMenu())}>
                  Log in
                </Link>
                <Link to="/register" className="btn btn-primary" onClick={() => dispatch(closeMobileMenu())}>
                  Sign up
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin, FaTwitter as Twitter } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <Briefcase size={22} />
              <span>JobPortal</span>
            </Link>
            <p className="footer-description">
              Find your dream job or the perfect candidate. Built with modern
              technologies for a seamless experience.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-link" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="#" className="footer-social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="footer-social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">For Candidates</h4>
            <Link to="/jobs" className="footer-link">Browse Jobs</Link>
            <Link to="/register" className="footer-link">Create Account</Link>
            <Link to="/dashboard" className="footer-link">Dashboard</Link>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">For Recruiters</h4>
            <Link to="/register" className="footer-link">Post a Job</Link>
            <Link to="/recruiter/dashboard" className="footer-link">Manage Jobs</Link>
            <Link to="/register" className="footer-link">Find Talent</Link>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">Resources</h4>
            <a href="#" className="footer-link">Blog</a>
            <a href="#" className="footer-link">Help Center</a>
            <a href="#" className="footer-link">Privacy Policy</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

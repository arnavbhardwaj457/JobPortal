import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Briefcase, FileText, Bookmark, CheckCircle, Clock, XCircle, Eye, ArrowRight } from "lucide-react";
import { fetchMyApplications, fetchApplicationStats } from "../../redux/slices/applicationSlice";
import useAuth from "../../hooks/useAuth";
import { formatDate, getStatusColor, formatRelativeTime } from "../../utils/helpers";
import { pageTransition, staggerContainer, staggerItem } from "../../utils/animations";
import Badge from "../../components/common/Badge/Badge";
import Loader from "../../components/common/Loader/Loader";
import EmptyState from "../../components/common/EmptyState/EmptyState";
import Button from "../../components/common/Button/Button";
import "./Dashboard.css";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { myApplications, stats, loading } = useSelector((state) => state.applications);

  useEffect(() => {
    dispatch(fetchMyApplications({ limit: 5 }));
    dispatch(fetchApplicationStats());
  }, [dispatch]);

  const statusCards = [
    { label: "Total Applied", value: stats?.totalApplied || 0, icon: <FileText size={22} />, color: "var(--primary)" },
    { label: "Pending", value: stats?.stats?.find((s) => s._id === "pending")?.count || 0, icon: <Clock size={22} />, color: "var(--warning)" },
    { label: "Accepted", value: stats?.stats?.find((s) => s._id === "accepted")?.count || 0, icon: <CheckCircle size={22} />, color: "var(--success)" },
    { label: "Rejected", value: stats?.stats?.find((s) => s._id === "rejected")?.count || 0, icon: <XCircle size={22} />, color: "var(--error)" },
  ];

  if (loading && !myApplications.length) return <Loader fullScreen />;

  return (
    <motion.div className="dashboard-page page-wrapper" {...pageTransition}>
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Welcome back, {user?.name?.split(" ")[0]} 👋</h1>
            <p className="dashboard-subtitle">Track your applications and career progress</p>
          </div>
          <Link to="/jobs" className="btn btn-primary">
            <Briefcase size={18} /> Browse Jobs
          </Link>
        </div>

        <motion.div className="dashboard-stats" variants={staggerContainer} initial="initial" animate="animate">
          {statusCards.map((card) => (
            <motion.div key={card.label} className="dashboard-stat-card" variants={staggerItem}>
              <div className="dashboard-stat-icon" style={{ background: `${card.color}15`, color: card.color }}>
                {card.icon}
              </div>
              <div>
                <p className="dashboard-stat-value">{card.value}</p>
                <p className="dashboard-stat-label">{card.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <div className="dashboard-section-header">
              <h2>Recent Applications</h2>
              <Link to="/applications" className="dashboard-view-all">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            {myApplications?.length > 0 ? (
              <div className="dashboard-applications">
                {myApplications.slice(0, 5).map((app) => (
                  <Link key={app._id} to={`/jobs/${app.job?._id}`} className="dashboard-app-item">
                    <div className="dashboard-app-info">
                      <h4>{app.job?.title || "Job"}</h4>
                      <p>{app.job?.company?.companyName}</p>
                    </div>
                    <div className="dashboard-app-right">
                      <Badge variant={app.status === "accepted" ? "success" : app.status === "rejected" ? "error" : app.status === "reviewed" ? "primary" : "warning"} size="sm">
                        {app.status}
                      </Badge>
                      <span className="dashboard-app-date">{formatRelativeTime(app.createdAt)}</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState title="No applications yet" description="Start applying to jobs to track your progress" action={<Link to="/jobs" className="btn btn-primary btn-sm">Find Jobs</Link>} />
            )}
          </div>

          <div className="dashboard-section">
            <h2>Quick Links</h2>
            <div className="dashboard-quick-links">
              <Link to="/profile" className="dashboard-quick-link">
                <Eye size={20} /> Edit Profile
              </Link>
              <Link to="/applications" className="dashboard-quick-link">
                <FileText size={20} /> My Applications
              </Link>
              <Link to="/jobs" className="dashboard-quick-link">
                <Briefcase size={20} /> Browse Jobs
              </Link>
              <Link to="/profile" className="dashboard-quick-link">
                <Bookmark size={20} /> Bookmarks
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;

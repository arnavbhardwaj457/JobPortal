import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Plus, Briefcase, Users, CheckCircle, Trash2, Edit, Eye } from "lucide-react";
import toast from "react-hot-toast";
import { fetchMyJobs, deleteJob } from "../../redux/slices/jobSlice";
import jobService from "../../services/jobService";
import { formatDate } from "../../utils/helpers";
import { pageTransition, staggerContainer, staggerItem } from "../../utils/animations";
import Button from "../../components/common/Button/Button";
import Badge from "../../components/common/Badge/Badge";
import Loader from "../../components/common/Loader/Loader";
import EmptyState from "../../components/common/EmptyState/EmptyState";
import "./RecruiterDashboard.css";

const COLORS = ["#2563EB", "#22C55E", "#F59E0B", "#EF4444"];

const RecruiterDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { myJobs, loading } = useSelector((state) => state.jobs);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    dispatch(fetchMyJobs({}));
    loadStats();
  }, [dispatch]);

  const loadStats = async () => {
    try {
      const data = await jobService.getJobStats();
      setStats(data.data);
    } catch {
      console.error("Failed to load stats");
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await dispatch(deleteJob(jobId)).unwrap();
      toast.success("Job deleted successfully");
    } catch (error) {
      toast.error(error || "Failed to delete job");
    }
  };

  const statusData = stats?.applicationsByStatus?.map((s) => ({
    name: s._id.charAt(0).toUpperCase() + s._id.slice(1),
    value: s.count,
  })) || [];

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyData = stats?.monthlyApplications?.map((m) => ({
    month: monthNames[m._id.month - 1],
    applications: m.count,
  })) || [];

  const statCards = [
    { label: "Total Jobs", value: stats?.totalJobs || 0, icon: <Briefcase size={22} />, color: "#2563EB" },
    { label: "Active Jobs", value: stats?.activeJobs || 0, icon: <CheckCircle size={22} />, color: "#22C55E" },
    { label: "Total Applicants", value: stats?.totalApplications || 0, icon: <Users size={22} />, color: "#7C3AED" },
  ];

  if (loading && !myJobs.length) return <Loader fullScreen />;

  return (
    <motion.div className="recruiter-page page-wrapper" {...pageTransition}>
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Recruiter Dashboard</h1>
            <p className="dashboard-subtitle">Manage your jobs and track applicants</p>
          </div>
          <Link to="/recruiter/post-job" className="btn btn-primary">
            <Plus size={18} /> Post a Job
          </Link>
        </div>

        <motion.div className="recruiter-stats" variants={staggerContainer} initial="initial" animate="animate">
          {statCards.map((card) => (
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

        <div className="recruiter-charts">
          {monthlyData.length > 0 && (
            <div className="chart-card">
              <h3>Applications Over Time</h3>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fill: "var(--text-secondary)", fontSize: 12 }} />
                  <YAxis tick={{ fill: "var(--text-secondary)", fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12 }} />
                  <Area type="monotone" dataKey="applications" stroke="#2563EB" fill="#2563EB" fillOpacity={0.1} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {statusData.length > 0 && (
            <div className="chart-card">
              <h3>Application Status</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                    {statusData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12 }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="recruiter-jobs-section">
          <h2>Your Posted Jobs</h2>
          {myJobs?.length > 0 ? (
            <div className="recruiter-jobs-list">
              {myJobs.map((job) => (
                <div key={job._id} className="recruiter-job-item">
                  <div className="recruiter-job-info">
                    <h3>{job.title}</h3>
                    <p>{job.company?.companyName} · {job.location}</p>
                    <div className="recruiter-job-meta">
                      <Badge variant="primary" size="sm">{job.employmentType}</Badge>
                      <span>{job.applicationsCount || 0} applicants</span>
                      <span>Posted {formatDate(job.createdAt)}</span>
                    </div>
                  </div>
                  <div className="recruiter-job-actions">
                    <Link to={`/recruiter/applicants/${job._id}`} className="btn btn-ghost btn-sm" title="View Applicants">
                      <Eye size={16} /> Applicants
                    </Link>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleDeleteJob(job._id)} title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No jobs posted" description="Create your first job posting to start receiving applications" action={<Link to="/recruiter/post-job" className="btn btn-primary btn-sm"><Plus size={14} /> Post a Job</Link>} />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default RecruiterDashboard;

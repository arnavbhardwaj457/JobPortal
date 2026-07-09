import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  MapPin,
  Building2,
  Clock,
  Briefcase,
  Globe,
  Bookmark,
  ArrowLeft,
  DollarSign,
  Users,
} from "lucide-react";
import toast from "react-hot-toast";
import { fetchJobById, clearSelectedJob } from "../../redux/slices/jobSlice";
import { applyToJob } from "../../redux/slices/applicationSlice";
import useAuth from "../../hooks/useAuth";
import userService from "../../services/userService";
import { formatSalary, formatDate, employmentTypeLabels } from "../../utils/helpers";
import { pageTransition } from "../../utils/animations";
import Badge from "../../components/common/Badge/Badge";
import Button from "../../components/common/Button/Button";
import Loader from "../../components/common/Loader/Loader";
import "./JobDetails.css";

const JobDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedJob: job, loading } = useSelector((state) => state.jobs);
  const { loading: applyLoading } = useSelector((state) => state.applications);
  const { isAuthenticated, isCandidate, user } = useAuth();

  useEffect(() => {
    dispatch(fetchJobById(id));
    if (isAuthenticated) {
      userService.addRecentlyViewed(id).catch(() => {});
    }
    return () => dispatch(clearSelectedJob());
  }, [dispatch, id, isAuthenticated]);

  const handleApply = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to apply");
      return;
    }
    if (!isCandidate) {
      toast.error("Only candidates can apply to jobs");
      return;
    }
    try {
      await dispatch(applyToJob({ job: id })).unwrap();
      toast.success("Application submitted successfully!");
    } catch (error) {
      toast.error(error || "Failed to apply");
    }
  };

  const handleBookmark = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to bookmark");
      return;
    }
    try {
      const response = await userService.toggleBookmark(id);
      toast.success(response.message);
    } catch {
      toast.error("Failed to bookmark");
    }
  };

  if (loading || !job) return <Loader fullScreen />;

  return (
    <motion.div className="job-details-page page-wrapper" {...pageTransition}>
      <div className="container">
        <Link to="/jobs" className="back-link">
          <ArrowLeft size={18} /> Back to Jobs
        </Link>

        <div className="job-details-layout">
          <div className="job-details-main">
            <div className="job-details-card">
              <div className="job-details-header">
                <div className="job-details-logo">
                  {job.company?.logo?.url ? (
                    <img src={job.company.logo.url} alt={job.company.companyName} />
                  ) : (
                    <Building2 size={32} />
                  )}
                </div>
                <div>
                  <h1 className="job-details-title">{job.title}</h1>
                  <p className="job-details-company">{job.company?.companyName}</p>
                </div>
              </div>

              <div className="job-details-meta">
                <div className="job-meta-item">
                  <MapPin size={16} /> {job.location}
                </div>
                <div className="job-meta-item">
                  <DollarSign size={16} /> {formatSalary(job.salary?.min, job.salary?.max)}
                </div>
                <div className="job-meta-item">
                  <Briefcase size={16} /> {job.experience}
                </div>
                <div className="job-meta-item">
                  <Clock size={16} /> Posted {formatDate(job.createdAt)}
                </div>
                <div className="job-meta-item">
                  <Users size={16} /> {job.applicationsCount || 0} applicants
                </div>
              </div>

              <div className="job-details-tags">
                <Badge variant="primary">
                  {employmentTypeLabels[job.employmentType] || job.employmentType}
                </Badge>
                {job.skills?.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>

              <div className="job-details-section">
                <h2>Description</h2>
                <div className="job-details-text">
                  {job.description?.split("\n").map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              {job.requirements?.length > 0 && (
                <div className="job-details-section">
                  <h2>Requirements</h2>
                  <ul className="job-details-list">
                    {job.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="job-details-sidebar">
            <div className="job-sidebar-card">
              <div className="job-sidebar-actions">
                {isCandidate && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleApply}
                    loading={applyLoading}
                    className="apply-btn"
                  >
                    Apply Now
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={handleBookmark}
                  icon={<Bookmark size={18} />}
                >
                  Bookmark
                </Button>
              </div>
            </div>

            {job.company && (
              <div className="job-sidebar-card">
                <h3 className="sidebar-card-title">About the Company</h3>
                <div className="sidebar-company-info">
                  <div className="sidebar-company-logo">
                    {job.company?.logo?.url ? (
                      <img src={job.company.logo.url} alt={job.company.companyName} />
                    ) : (
                      <Building2 size={24} />
                    )}
                  </div>
                  <div>
                    <h4>{job.company.companyName}</h4>
                    {job.company.location && (
                      <p className="sidebar-company-location">
                        <MapPin size={14} /> {job.company.location}
                      </p>
                    )}
                  </div>
                </div>
                {job.company.description && (
                  <p className="sidebar-company-desc">{job.company.description}</p>
                )}
                {job.company.website && (
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sidebar-company-website"
                  >
                    <Globe size={14} /> Visit Website
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default JobDetails;

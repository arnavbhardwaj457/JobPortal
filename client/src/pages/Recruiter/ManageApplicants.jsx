import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { ArrowLeft, Check, X, FileText } from "lucide-react";
import toast from "react-hot-toast";
import { fetchJobApplications, updateApplicationStatus } from "../../redux/slices/applicationSlice";
import { formatDate } from "../../utils/helpers";
import { pageTransition, staggerContainer, staggerItem } from "../../utils/animations";
import Badge from "../../components/common/Badge/Badge";
import Avatar from "../../components/common/Avatar/Avatar";
import Button from "../../components/common/Button/Button";
import Loader from "../../components/common/Loader/Loader";
import EmptyState from "../../components/common/EmptyState/EmptyState";
import "./ManageApplicants.css";

const ManageApplicants = () => {
  const { jobId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { jobApplications, loading } = useSelector((state) => state.applications);

  useEffect(() => {
    dispatch(fetchJobApplications({ jobId, params: {} }));
  }, [dispatch, jobId]);

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      await dispatch(updateApplicationStatus({ id: applicationId, status })).unwrap();
      toast.success(`Application ${status}`);
    } catch (error) {
      toast.error(error || "Failed to update status");
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <motion.div className="applicants-page page-wrapper" {...pageTransition}>
      <div className="container" style={{ maxWidth: 900 }}>
        <button className="back-link" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
        <h1 className="page-title">Applicants</h1>
        <p className="page-subtitle">{jobApplications?.length || 0} applications received</p>

        {jobApplications?.length > 0 ? (
          <motion.div className="applicants-list" variants={staggerContainer} initial="initial" animate="animate">
            {jobApplications.map((app) => (
              <motion.div key={app._id} className="applicant-card" variants={staggerItem}>
                <div className="applicant-info">
                  <Avatar src={app.candidate?.profileImage?.url} name={app.candidate?.name} size="lg" />
                  <div>
                    <h3>{app.candidate?.name}</h3>
                    <p>{app.candidate?.email}</p>
                    {app.candidate?.skills?.length > 0 && (
                      <div className="applicant-skills">
                        {app.candidate.skills.slice(0, 4).map((skill) => (
                          <Badge key={skill} size="sm">{skill}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="applicant-actions">
                  <Badge variant={app.status === "accepted" ? "success" : app.status === "rejected" ? "error" : app.status === "reviewed" ? "primary" : "warning"}>
                    {app.status}
                  </Badge>
                  <div className="applicant-btns">
                    {app.resume?.url && (
                      <a href={app.resume.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                        <FileText size={14} /> Resume
                      </a>
                    )}
                    {app.status !== "accepted" && (
                      <Button size="sm" variant="primary" onClick={() => handleStatusUpdate(app._id, "accepted")} icon={<Check size={14} />}>
                        Accept
                      </Button>
                    )}
                    {app.status !== "rejected" && (
                      <Button size="sm" variant="ghost" onClick={() => handleStatusUpdate(app._id, "rejected")} icon={<X size={14} />}>
                        Reject
                      </Button>
                    )}
                  </div>
                  <span className="applicant-date">Applied {formatDate(app.createdAt)}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <EmptyState title="No applicants yet" description="Applications will appear here once candidates apply to this job" />
        )}
      </div>
    </motion.div>
  );
};

export default ManageApplicants;

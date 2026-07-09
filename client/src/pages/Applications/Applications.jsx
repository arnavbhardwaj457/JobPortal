import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { MapPin, Building2, Clock } from "lucide-react";
import { fetchMyApplications } from "../../redux/slices/applicationSlice";
import { formatDate, getStatusColor, formatSalary, employmentTypeLabels } from "../../utils/helpers";
import { pageTransition, staggerContainer, staggerItem } from "../../utils/animations";
import Badge from "../../components/common/Badge/Badge";
import Pagination from "../../components/common/Pagination/Pagination";
import Loader from "../../components/common/Loader/Loader";
import EmptyState from "../../components/common/EmptyState/EmptyState";
import "./Applications.css";

const Applications = () => {
  const dispatch = useDispatch();
  const { myApplications, pagination, loading } = useSelector((state) => state.applications);

  useEffect(() => {
    dispatch(fetchMyApplications({ page: 1, limit: 10 }));
  }, [dispatch]);

  const handlePageChange = (page) => {
    dispatch(fetchMyApplications({ page, limit: 10 }));
  };

  if (loading && !myApplications.length) return <Loader fullScreen />;

  return (
    <motion.div className="applications-page page-wrapper" {...pageTransition}>
      <div className="container" style={{ maxWidth: 900 }}>
        <h1 className="page-title">My Applications</h1>
        <p className="page-subtitle">{pagination?.total || 0} applications total</p>

        {myApplications?.length > 0 ? (
          <>
            <motion.div className="applications-list" variants={staggerContainer} initial="initial" animate="animate">
              {myApplications.map((app) => (
                <motion.div key={app._id} variants={staggerItem}>
                  <Link to={`/jobs/${app.job?._id}`} className="application-card">
                    <div className="application-card-left">
                      <div className="application-logo">
                        {app.job?.company?.logo?.url ? (
                          <img src={app.job.company.logo.url} alt="" />
                        ) : (
                          <Building2 size={20} />
                        )}
                      </div>
                      <div>
                        <h3 className="application-title">{app.job?.title}</h3>
                        <p className="application-company">{app.job?.company?.companyName}</p>
                        <div className="application-meta">
                          <span><MapPin size={14} /> {app.job?.location}</span>
                          <span><Clock size={14} /> Applied {formatDate(app.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="application-card-right">
                      <Badge
                        variant={app.status === "accepted" ? "success" : app.status === "rejected" ? "error" : app.status === "reviewed" ? "primary" : "warning"}
                      >
                        {app.status}
                      </Badge>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
            <Pagination currentPage={pagination?.page || 1} totalPages={pagination?.pages || 1} onPageChange={handlePageChange} />
          </>
        ) : (
          <EmptyState title="No applications yet" description="Start applying to jobs to see them here" action={<Link to="/jobs" className="btn btn-primary btn-sm">Browse Jobs</Link>} />
        )}
      </div>
    </motion.div>
  );
};

export default Applications;

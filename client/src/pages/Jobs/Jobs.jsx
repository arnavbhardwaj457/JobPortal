import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Building2,
  Bookmark,
  X,
} from "lucide-react";
import { fetchJobs, setFilters, clearFilters } from "../../redux/slices/jobSlice";
import useDebounce from "../../hooks/useDebounce";
import useAuth from "../../hooks/useAuth";
import { formatSalary, formatRelativeTime, employmentTypeLabels } from "../../utils/helpers";
import { staggerContainer, staggerItem, pageTransition } from "../../utils/animations";
import Badge from "../../components/common/Badge/Badge";
import Pagination from "../../components/common/Pagination/Pagination";
import { SkeletonCard } from "../../components/common/Skeleton/Skeleton";
import EmptyState from "../../components/common/EmptyState/EmptyState";
import Button from "../../components/common/Button/Button";
import userService from "../../services/userService";
import toast from "react-hot-toast";
import "./Jobs.css";

const Jobs = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { jobs, loading, pagination, filters } = useSelector((state) => state.jobs);
  const { isAuthenticated, isCandidate, user } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchParams.get("search") || "");
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    const params = {
      page: searchParams.get("page") || 1,
      search: debouncedSearch || undefined,
      location: filters.location || searchParams.get("location") || undefined,
      employmentType: filters.employmentType || undefined,
      experience: filters.experience || undefined,
      salaryMin: filters.salaryMin || undefined,
      salaryMax: filters.salaryMax || undefined,
      sort: filters.sort || undefined,
    };

    Object.keys(params).forEach(
      (key) => params[key] === undefined && delete params[key]
    );

    dispatch(fetchJobs(params));
  }, [dispatch, debouncedSearch, filters, searchParams]);

  const handlePageChange = (page) => {
    setSearchParams((prev) => {
      prev.set("page", page);
      return prev;
    });
  };

  const handleBookmark = async (e, jobId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error("Please log in to bookmark jobs");
      return;
    }
    try {
      const response = await userService.toggleBookmark(jobId);
      toast.success(response.message);
    } catch {
      toast.error("Failed to bookmark job");
    }
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
    setLocalSearch("");
    setSearchParams({});
  };

  const hasActiveFilters =
    filters.location ||
    filters.employmentType ||
    filters.experience ||
    filters.salaryMin ||
    filters.salaryMax;

  return (
    <motion.div className="jobs-page page-wrapper" {...pageTransition}>
      <div className="container">
        <div className="jobs-header">
          <h1 className="jobs-title">Find Jobs</h1>
          <p className="jobs-subtitle">
            {pagination?.total
              ? `${pagination.total} opportunities found`
              : "Search through thousands of opportunities"}
          </p>
        </div>

        <div className="jobs-search-bar">
          <div className="jobs-search-field">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search jobs, skills, companies..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
          </div>
          <button
            className={`jobs-filter-toggle ${showFilters ? "active" : ""}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>
        </div>

        {showFilters && (
          <motion.div
            className="jobs-filters"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="jobs-filters-grid">
              <div className="filter-group">
                <label>Location</label>
                <div className="filter-input-wrapper">
                  <MapPin size={16} />
                  <input
                    type="text"
                    placeholder="City or remote"
                    value={filters.location}
                    onChange={(e) =>
                      dispatch(setFilters({ location: e.target.value }))
                    }
                  />
                </div>
              </div>
              <div className="filter-group">
                <label>Employment Type</label>
                <select
                  value={filters.employmentType}
                  onChange={(e) =>
                    dispatch(setFilters({ employmentType: e.target.value }))
                  }
                >
                  <option value="">All Types</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="internship">Internship</option>
                  <option value="contract">Contract</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Experience</label>
                <select
                  value={filters.experience}
                  onChange={(e) =>
                    dispatch(setFilters({ experience: e.target.value }))
                  }
                >
                  <option value="">All Levels</option>
                  <option value="0-1 years">0-1 years</option>
                  <option value="1-3 years">1-3 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Sort By</label>
                <select
                  value={filters.sort}
                  onChange={(e) =>
                    dispatch(setFilters({ sort: e.target.value }))
                  }
                >
                  <option value="newest">Newest First</option>
                  <option value="salary">Highest Salary</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>
            </div>
            {hasActiveFilters && (
              <button className="jobs-clear-filters" onClick={handleClearFilters}>
                <X size={14} /> Clear all filters
              </button>
            )}
          </motion.div>
        )}

        {loading ? (
          <div className="jobs-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : jobs?.length > 0 ? (
          <>
            <motion.div
              className="jobs-grid"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {jobs.map((job) => (
                <motion.div key={job._id} variants={staggerItem}>
                  <Link to={`/jobs/${job._id}`} className="job-card">
                    <div className="job-card-top">
                      <div className="job-card-header">
                        <div className="job-card-logo">
                          {job.company?.logo?.url ? (
                            <img
                              src={job.company.logo.url}
                              alt={job.company.companyName}
                            />
                          ) : (
                            <Building2 size={22} />
                          )}
                        </div>
                        <div className="job-card-info">
                          <h3 className="job-card-title">{job.title}</h3>
                          <p className="job-card-company">
                            {job.company?.companyName}
                          </p>
                        </div>
                      </div>
                      {isAuthenticated && isCandidate && (
                        <button
                          className={`job-card-bookmark ${
                            user?.bookmarks?.includes(job._id) ? "bookmarked" : ""
                          }`}
                          onClick={(e) => handleBookmark(e, job._id)}
                        >
                          <Bookmark size={18} />
                        </button>
                      )}
                    </div>
                    <div className="job-card-meta">
                      <span><MapPin size={14} /> {job.location}</span>
                      <span>{formatSalary(job.salary?.min, job.salary?.max)}</span>
                      <span>{job.experience}</span>
                    </div>
                    <div className="job-card-tags">
                      <Badge variant="primary" size="sm">
                        {employmentTypeLabels[job.employmentType] || job.employmentType}
                      </Badge>
                      {job.skills?.slice(0, 3).map((skill) => (
                        <Badge key={skill} size="sm">{skill}</Badge>
                      ))}
                    </div>
                    <div className="job-card-footer">
                      <span className="job-card-time">
                        {formatRelativeTime(job.createdAt)}
                      </span>
                      <span className="job-card-applicants">
                        {job.applicationsCount || 0} applicants
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
            <Pagination
              currentPage={pagination?.page || 1}
              totalPages={pagination?.pages || 1}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <EmptyState
            title="No jobs found"
            description="Try adjusting your search or filters to find what you're looking for"
            action={
              <Button variant="outline" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            }
          />
        )}
      </div>
    </motion.div>
  );
};

export default Jobs;

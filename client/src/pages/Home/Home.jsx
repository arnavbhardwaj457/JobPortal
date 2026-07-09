import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Briefcase,
  Users,
  Building2,
  TrendingUp,
  ArrowRight,
  Star,
  Zap,
  Shield,
} from "lucide-react";
import { fetchFeaturedJobs } from "../../redux/slices/jobSlice";
import { formatSalary, employmentTypeLabels } from "../../utils/helpers";
import { staggerContainer, staggerItem, slideUp } from "../../utils/animations";
import Button from "../../components/common/Button/Button";
import Badge from "../../components/common/Badge/Badge";
import "./Home.css";

const StatCounter = ({ value, label, icon }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div className="stat-card" {...staggerItem}>
      <div className="stat-icon">{icon}</div>
      <h3 className="stat-value">{count.toLocaleString()}+</h3>
      <p className="stat-label">{label}</p>
    </motion.div>
  );
};

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { featuredJobs } = useSelector((state) => state.jobs);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  useEffect(() => {
    dispatch(fetchFeaturedJobs());
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (searchLocation) params.set("location", searchLocation);
    navigate(`/jobs?${params.toString()}`);
  };

  const features = [
    {
      icon: <Zap size={24} />,
      title: "Smart Job Matching",
      description: "Our platform connects you with relevant opportunities based on your skills and preferences.",
    },
    {
      icon: <Shield size={24} />,
      title: "Verified Companies",
      description: "All companies on our platform are verified to ensure a safe and trustworthy experience.",
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Career Growth",
      description: "Track your applications, get insights, and manage your career journey all in one place.",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer at Google",
      text: "JobPortal helped me land my dream role. The application tracking made the process so smooth.",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      role: "Product Manager at Flipkart",
      text: "As a recruiter, the quality of candidates I found here was exceptional. Highly recommend.",
      rating: 5,
    },
    {
      name: "Ananya Patel",
      role: "Data Scientist at Microsoft",
      text: "The search filters are incredibly precise. I found exactly the kind of role I was looking for.",
      rating: 5,
    },
  ];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-bg-gradient" />
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="hero-badge">
              <Zap size={14} />
              <span>Trusted by 10,000+ professionals</span>
            </div>
            <h1 className="hero-title">
              Find Your Next
              <span className="text-gradient"> Dream Career</span>
              <br />
              Opportunity
            </h1>
            <p className="hero-subtitle">
              Discover thousands of job opportunities from top companies.
              Whether you&apos;re a candidate or recruiter, we make hiring seamless.
            </p>
            <form className="hero-search" onSubmit={handleSearch}>
              <div className="hero-search-field">
                <Search size={20} />
                <input
                  type="text"
                  placeholder="Job title, skill, or keyword"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="hero-search-divider" />
              <div className="hero-search-field">
                <MapPin size={20} />
                <input
                  type="text"
                  placeholder="City or remote"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>
              <Button type="submit" variant="primary" size="lg" icon={<Search size={18} />}>
                Search
              </Button>
            </form>
            <div className="hero-tags">
              <span className="hero-tags-label">Popular:</span>
              {["React", "Node.js", "Python", "Design", "Remote"].map((tag) => (
                <Link
                  key={tag}
                  to={`/jobs?search=${tag}`}
                  className="hero-tag"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div
            className="stats-grid"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <StatCounter value={5000} label="Active Jobs" icon={<Briefcase size={28} />} />
            <StatCounter value={2500} label="Companies" icon={<Building2 size={28} />} />
            <StatCounter value={10000} label="Candidates" icon={<Users size={28} />} />
            <StatCounter value={8000} label="Hires Made" icon={<TrendingUp size={28} />} />
          </motion.div>
        </div>
      </section>

      {featuredJobs?.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Latest Opportunities</h2>
                <p className="section-subtitle">
                  Explore fresh job openings from leading companies
                </p>
              </div>
              <Link to="/jobs" className="btn btn-outline btn-sm">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <motion.div
              className="grid grid-3"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {featuredJobs.slice(0, 6).map((job) => (
                <motion.div key={job._id} variants={staggerItem}>
                  <Link to={`/jobs/${job._id}`} className="job-card-home">
                    <div className="job-card-home-header">
                      <div className="job-card-home-logo">
                        {job.company?.logo?.url ? (
                          <img src={job.company.logo.url} alt={job.company.companyName} />
                        ) : (
                          <Building2 size={24} />
                        )}
                      </div>
                      <div>
                        <h3 className="job-card-home-title">{job.title}</h3>
                        <p className="job-card-home-company">
                          {job.company?.companyName}
                        </p>
                      </div>
                    </div>
                    <div className="job-card-home-meta">
                      <span><MapPin size={14} /> {job.location}</span>
                      <span>{formatSalary(job.salary?.min, job.salary?.max)}</span>
                    </div>
                    <div className="job-card-home-tags">
                      <Badge variant="primary" size="sm">
                        {employmentTypeLabels[job.employmentType] || job.employmentType}
                      </Badge>
                      {job.skills?.slice(0, 2).map((skill) => (
                        <Badge key={skill} size="sm">{skill}</Badge>
                      ))}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      <section className="section features-section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Why Choose JobPortal?</h2>
            <p className="section-subtitle">
              Everything you need to accelerate your career or find top talent
            </p>
          </div>
          <motion.div
            className="grid grid-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                className="feature-card"
                variants={staggerItem}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">What People Say</h2>
            <p className="section-subtitle">
              Hear from professionals who found success through our platform
            </p>
          </div>
          <motion.div
            className="grid grid-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                className="testimonial-card"
                variants={staggerItem}
              >
                <div className="testimonial-stars">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="var(--warning)" color="var(--warning)" />
                  ))}
                </div>
                <p className="testimonial-text">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="testimonial-name">{testimonial.name}</p>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="cta-title">Ready to Take the Next Step?</h2>
            <p className="cta-subtitle">
              Join thousands of professionals and companies already using JobPortal
            </p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/jobs" className="btn btn-outline btn-lg">
                Browse Jobs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

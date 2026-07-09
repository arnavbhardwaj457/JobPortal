import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, X } from "lucide-react";
import toast from "react-hot-toast";
import { createJob } from "../../redux/slices/jobSlice";
import { fetchMyCompany, createCompany } from "../../redux/slices/companySlice";
import { jobSchema, companySchema } from "../../utils/validationSchemas";
import { pageTransition } from "../../utils/animations";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";
import "./PostJob.css";

const PostJob = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { myCompany } = useSelector((state) => state.company);
  const [skillInput, setSkillInput] = useState("");
  const [reqInput, setReqInput] = useState("");
  const [skills, setSkills] = useState([]);
  const [requirements, setRequirements] = useState([]);
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [companyLoading, setCompanyLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    resolver: zodResolver(jobSchema),
  });

  const { register: registerCompany, handleSubmit: handleCompanySubmit, formState: { errors: companyErrors } } = useForm({
    resolver: zodResolver(companySchema),
  });

  useEffect(() => {
    dispatch(fetchMyCompany());
  }, [dispatch]);

  useEffect(() => {
    if (myCompany) {
      setValue("company", myCompany._id);
      setShowCompanyForm(false);
    } else {
      setShowCompanyForm(true);
    }
  }, [myCompany, setValue]);

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const addRequirement = () => {
    if (reqInput.trim()) {
      setRequirements([...requirements, reqInput.trim()]);
      setReqInput("");
    }
  };

  const onSubmitCompany = async (data) => {
    setCompanyLoading(true);
    try {
      await dispatch(createCompany(data)).unwrap();
      toast.success("Company created successfully");
    } catch (error) {
      toast.error(error || "Failed to create company");
    } finally {
      setCompanyLoading(false);
    }
  };

  const onSubmit = async (data) => {
    const jobData = {
      ...data,
      skills,
      requirements,
      salary: {
        min: data.salaryMin ? parseInt(data.salaryMin) : undefined,
        max: data.salaryMax ? parseInt(data.salaryMax) : undefined,
      },
    };
    delete jobData.salaryMin;
    delete jobData.salaryMax;

    try {
      await dispatch(createJob(jobData)).unwrap();
      toast.success("Job posted successfully!");
      navigate("/recruiter/dashboard");
    } catch (error) {
      toast.error(error || "Failed to post job");
    }
  };

  return (
    <motion.div className="post-job-page page-wrapper" {...pageTransition}>
      <div className="container" style={{ maxWidth: 720 }}>
        <button className="back-link" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back
        </button>
        <h1 className="page-title">Post a New Job</h1>

        {showCompanyForm && !myCompany && (
          <div className="post-job-card" style={{ marginBottom: 24 }}>
            <h2 className="post-job-section-title">Create Your Company First</h2>
            <form onSubmit={handleCompanySubmit(onSubmitCompany)} className="post-job-form">
              <Input label="Company Name" error={companyErrors.companyName?.message} {...registerCompany("companyName")} />
              <Input label="Website" placeholder="https://example.com" error={companyErrors.website?.message} {...registerCompany("website")} />
              <Input label="Description" type="textarea" error={companyErrors.description?.message} {...registerCompany("description")} />
              <Input label="Industry" {...registerCompany("industry")} />
              <Input label="Location" {...registerCompany("location")} />
              <Button type="submit" variant="primary" loading={companyLoading}>Create Company</Button>
            </form>
          </div>
        )}

        {myCompany && (
          <div className="post-job-card">
            <form onSubmit={handleSubmit(onSubmit)} className="post-job-form">
              <Input label="Job Title" placeholder="e.g. Senior React Developer" error={errors.title?.message} {...register("title")} />
              <input type="hidden" {...register("company")} />
              <div className="post-job-row">
                <Input label="Location" placeholder="e.g. Bangalore, India" error={errors.location?.message} {...register("location")} />
                <Input label="Experience" placeholder="e.g. 2-4 years" error={errors.experience?.message} {...register("experience")} />
              </div>
              <div className="post-job-row">
                <Input label="Min Salary" type="number" placeholder="e.g. 500000" {...register("salaryMin")} />
                <Input label="Max Salary" type="number" placeholder="e.g. 1200000" {...register("salaryMax")} />
              </div>
              <div className="input-group">
                <label className="input-label">Employment Type</label>
                <select className="input-field" {...register("employmentType")}>
                  <option value="">Select type</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="internship">Internship</option>
                  <option value="contract">Contract</option>
                  <option value="remote">Remote</option>
                </select>
                {errors.employmentType && <span className="input-error-text">{errors.employmentType.message}</span>}
              </div>
              <Input label="Description" type="textarea" placeholder="Describe the role, responsibilities, and what makes it great..." error={errors.description?.message} {...register("description")} />

              <div className="post-job-tags-section">
                <label className="input-label">Skills</label>
                <div className="post-job-tag-input">
                  <input type="text" placeholder="Add a skill" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())} />
                  <button type="button" className="btn btn-primary btn-sm" onClick={addSkill}><Plus size={16} /></button>
                </div>
                <div className="post-job-tags">
                  {skills.map((skill) => (
                    <span key={skill} className="profile-skill-tag">{skill}<button type="button" onClick={() => setSkills(skills.filter((s) => s !== skill))}><X size={14} /></button></span>
                  ))}
                </div>
              </div>

              <div className="post-job-tags-section">
                <label className="input-label">Requirements</label>
                <div className="post-job-tag-input">
                  <input type="text" placeholder="Add a requirement" value={reqInput} onChange={(e) => setReqInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addRequirement())} />
                  <button type="button" className="btn btn-primary btn-sm" onClick={addRequirement}><Plus size={16} /></button>
                </div>
                <div className="post-job-reqs">
                  {requirements.map((req, i) => (
                    <div key={i} className="post-job-req-item">
                      <span>{req}</span>
                      <button type="button" onClick={() => setRequirements(requirements.filter((_, idx) => idx !== i))}><X size={14} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg">Post Job</Button>
            </form>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PostJob;

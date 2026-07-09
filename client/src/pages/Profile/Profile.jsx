import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { Camera, Upload, X, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import { getMe } from "../../redux/slices/authSlice";
import userService from "../../services/userService";
import { pageTransition } from "../../utils/animations";
import Avatar from "../../components/common/Avatar/Avatar";
import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import Loader from "../../components/common/Loader/Loader";
import "./Profile.css";

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await userService.getProfile();
      setProfileData(data.data.user);
    } catch {
      toast.error("Failed to load profile");
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await userService.updateProfile({
        name: profileData.name,
        phone: profileData.phone,
        location: profileData.location,
        bio: profileData.bio,
        skills: profileData.skills,
        education: profileData.education,
        experience: profileData.experience,
      });
      dispatch(getMe());
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      await userService.uploadAvatar(file);
      dispatch(getMe());
      loadProfile();
      toast.success("Profile image updated");
    } catch {
      toast.error("Failed to upload image");
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File must be less than 5MB");
      return;
    }
    try {
      await userService.uploadResume(file);
      loadProfile();
      toast.success("Resume uploaded successfully");
    } catch {
      toast.error("Failed to upload resume");
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !profileData.skills?.includes(skillInput.trim())) {
      setProfileData({
        ...profileData,
        skills: [...(profileData.skills || []), skillInput.trim()],
      });
      setSkillInput("");
    }
  };

  const removeSkill = (skill) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter((s) => s !== skill),
    });
  };

  const addEducation = () => {
    setProfileData({
      ...profileData,
      education: [
        ...(profileData.education || []),
        { institution: "", degree: "", field: "", startYear: "", endYear: "" },
      ],
    });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...profileData.education];
    updated[index] = { ...updated[index], [field]: value };
    setProfileData({ ...profileData, education: updated });
  };

  const removeEducation = (index) => {
    setProfileData({
      ...profileData,
      education: profileData.education.filter((_, i) => i !== index),
    });
  };

  const addExperience = () => {
    setProfileData({
      ...profileData,
      experience: [
        ...(profileData.experience || []),
        { company: "", position: "", description: "", current: false },
      ],
    });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...profileData.experience];
    updated[index] = { ...updated[index], [field]: value };
    setProfileData({ ...profileData, experience: updated });
  };

  const removeExperience = (index) => {
    setProfileData({
      ...profileData,
      experience: profileData.experience.filter((_, i) => i !== index),
    });
  };

  if (!profileData) return <Loader fullScreen />;

  const completion = profileData.profileCompletion || 0;

  return (
    <motion.div className="profile-page page-wrapper" {...pageTransition}>
      <div className="container">
        <div className="profile-layout">
          <div className="profile-sidebar-section">
            <div className="profile-avatar-card">
              <div className="profile-avatar-wrapper">
                <Avatar src={profileData.profileImage?.url} name={profileData.name} size="xl" />
                <label className="profile-avatar-upload">
                  <Camera size={16} />
                  <input type="file" accept="image/*" onChange={handleAvatarUpload} hidden />
                </label>
              </div>
              <h2 className="profile-name">{profileData.name}</h2>
              <p className="profile-email">{profileData.email}</p>
              <p className="profile-role">{profileData.role}</p>

              <div className="profile-completion">
                <div className="profile-completion-header">
                  <span>Profile Completion</span>
                  <span className="profile-completion-percent">{completion}%</span>
                </div>
                <div className="profile-completion-bar">
                  <div
                    className="profile-completion-fill"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="profile-resume-card">
              <h3>Resume</h3>
              {profileData.resume?.url ? (
                <div className="profile-resume-info">
                  <a href={profileData.resume.url} target="_blank" rel="noopener noreferrer" className="profile-resume-link">
                    View Resume (PDF)
                  </a>
                  <label className="btn btn-outline btn-sm">
                    <Upload size={14} /> Replace
                    <input type="file" accept=".pdf" onChange={handleResumeUpload} hidden />
                  </label>
                </div>
              ) : (
                <label className="profile-resume-upload">
                  <Upload size={24} />
                  <span>Upload your resume (PDF, max 5MB)</span>
                  <input type="file" accept=".pdf" onChange={handleResumeUpload} hidden />
                </label>
              )}
            </div>
          </div>

          <div className="profile-main">
            <form onSubmit={handleUpdateProfile}>
              <div className="profile-section">
                <h3 className="profile-section-title">Basic Information</h3>
                <div className="profile-form-grid">
                  <Input label="Full Name" value={profileData.name || ""} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} />
                  <Input label="Phone" value={profileData.phone || ""} onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })} />
                  <Input label="Location" value={profileData.location || ""} onChange={(e) => setProfileData({ ...profileData, location: e.target.value })} />
                </div>
                <Input label="Bio" type="textarea" value={profileData.bio || ""} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })} className="profile-bio" />
              </div>

              <div className="profile-section">
                <h3 className="profile-section-title">Skills</h3>
                <div className="profile-skill-input">
                  <input type="text" placeholder="Add a skill" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())} />
                  <button type="button" className="btn btn-primary btn-sm" onClick={addSkill}>
                    <Plus size={16} />
                  </button>
                </div>
                <div className="profile-skills-list">
                  {profileData.skills?.map((skill) => (
                    <span key={skill} className="profile-skill-tag">
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)}><X size={14} /></button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <div className="profile-section-header">
                  <h3 className="profile-section-title">Education</h3>
                  <button type="button" className="btn btn-outline btn-sm" onClick={addEducation}>
                    <Plus size={14} /> Add
                  </button>
                </div>
                {profileData.education?.map((edu, index) => (
                  <div key={index} className="profile-entry">
                    <div className="profile-form-grid">
                      <Input label="Institution" value={edu.institution} onChange={(e) => updateEducation(index, "institution", e.target.value)} />
                      <Input label="Degree" value={edu.degree} onChange={(e) => updateEducation(index, "degree", e.target.value)} />
                      <Input label="Field" value={edu.field || ""} onChange={(e) => updateEducation(index, "field", e.target.value)} />
                    </div>
                    <button type="button" className="profile-remove-btn" onClick={() => removeEducation(index)}>
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="profile-section">
                <div className="profile-section-header">
                  <h3 className="profile-section-title">Experience</h3>
                  <button type="button" className="btn btn-outline btn-sm" onClick={addExperience}>
                    <Plus size={14} /> Add
                  </button>
                </div>
                {profileData.experience?.map((exp, index) => (
                  <div key={index} className="profile-entry">
                    <div className="profile-form-grid">
                      <Input label="Company" value={exp.company} onChange={(e) => updateExperience(index, "company", e.target.value)} />
                      <Input label="Position" value={exp.position} onChange={(e) => updateExperience(index, "position", e.target.value)} />
                    </div>
                    <Input label="Description" type="textarea" value={exp.description || ""} onChange={(e) => updateExperience(index, "description", e.target.value)} />
                    <button type="button" className="profile-remove-btn" onClick={() => removeExperience(index)}>
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                ))}
              </div>

              <Button type="submit" variant="primary" size="lg" loading={loading}>
                Save Changes
              </Button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;

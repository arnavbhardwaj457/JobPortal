import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, Lock, User, Briefcase } from "lucide-react";
import toast from "react-hot-toast";
import { register as registerUser, clearError } from "../../redux/slices/authSlice";
import { registerSchema } from "../../utils/validationSchemas";
import { pageTransition } from "../../utils/animations";
import useAuth from "../../hooks/useAuth";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";
import "./Auth.css";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error, user } = useAuth();
  const [role, setRole] = useState("candidate");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "candidate" },
  });

  useEffect(() => {
    if (isAuthenticated && user) {
      const redirect = user.role === "recruiter" ? "/recruiter/dashboard" : "/dashboard";
      navigate(redirect, { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleRoleToggle = (newRole) => {
    setRole(newRole);
    setValue("role", newRole);
  };

  const onSubmit = (data) => {
    const { confirmPassword, ...userData } = data;
    dispatch(registerUser(userData));
  };

  return (
    <motion.div className="auth-page" {...pageTransition}>
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <Briefcase size={28} />
            </div>
            <h1 className="auth-title">Create an account</h1>
            <p className="auth-subtitle">Get started with your free account</p>
          </div>

          <div className="auth-role-toggle">
            <button
              type="button"
              className={`auth-role-btn ${role === "candidate" ? "active" : ""}`}
              onClick={() => handleRoleToggle("candidate")}
            >
              <User size={18} />
              Candidate
            </button>
            <button
              type="button"
              className={`auth-role-btn ${role === "recruiter" ? "active" : ""}`}
              onClick={() => handleRoleToggle("recruiter")}
            >
              <Briefcase size={18} />
              Recruiter
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <Input
              label="Full Name"
              placeholder="John Doe"
              icon={<User size={18} />}
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              icon={<Mail size={18} />}
              error={errors.email?.message}
              {...register("email")}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Min. 6 characters"
              icon={<Lock size={18} />}
              error={errors.password?.message}
              {...register("password")}
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              icon={<Lock size={18} />}
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="auth-submit"
            >
              Create Account
            </Button>
          </form>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">Log in</Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Register;

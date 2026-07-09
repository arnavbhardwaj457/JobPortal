import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, Lock, Briefcase } from "lucide-react";
import toast from "react-hot-toast";
import { login, clearError } from "../../redux/slices/authSlice";
import { loginSchema } from "../../utils/validationSchemas";
import { pageTransition } from "../../utils/animations";
import useAuth from "../../hooks/useAuth";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";
import "./Auth.css";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error, user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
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

  const onSubmit = (data) => {
    dispatch(login(data));
  };

  return (
    <motion.div className="auth-page" {...pageTransition}>
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <Briefcase size={28} />
            </div>
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Log in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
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
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              icon={<Lock size={18} />}
              error={errors.password?.message}
              {...register("password")}
            />
            <div className="auth-options">
              <label className="auth-checkbox">
                <input
                  type="checkbox"
                  onChange={() => setShowPassword(!showPassword)}
                />
                <span>Show password</span>
              </label>
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="auth-submit"
            >
              Log in
            </Button>
          </form>

          <p className="auth-footer">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="auth-link">Sign up</Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;

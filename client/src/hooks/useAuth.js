import { useSelector } from "react-redux";

const useAuth = () => {
  const { user, token, isAuthenticated, loading } = useSelector(
    (state) => state.auth
  );

  return {
    user,
    token,
    isAuthenticated,
    loading,
    isCandidate: user?.role === "candidate",
    isRecruiter: user?.role === "recruiter",
    isAdmin: user?.role === "admin",
  };
};

export default useAuth;

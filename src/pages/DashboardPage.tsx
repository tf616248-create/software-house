import { useEffect } from "react";
import { useAuth } from "../context/auth-context";
import { useNavigate } from "react-router-dom";
import LoadingScreen from "../components/common/LoadingScreen";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    switch (user.role) {
      case "admin":
        navigate("/admin", { replace: true });
        break;
      case "agent":
        navigate("/agent", { replace: true });
        break;
      case "customer":
        navigate("/customer", { replace: true });
        break;
      default:
        navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  return <LoadingScreen message="Redirecting..." />;
};

export default DashboardPage;

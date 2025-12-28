import LogoutIcon from "@mui/icons-material/Logout";
import { Button } from "@mui/material";
import { useAuth } from "../../context/auth-context";

const LogOutButton = () => {
  const Auth = useAuth();
  return (
    <Button
      onClick={Auth.logout}
      variant="outlined"
      color="error"
      startIcon={<LogoutIcon />}
    >
      Logout
    </Button>
  );
};
export default LogOutButton;

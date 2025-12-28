import { TextField } from "@mui/material";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../components/UI/ErrorMessage";
import { postLogin } from "../api/service-authentication";
import { AuthContext } from "../context/auth-context";

const LoginPage = () => {
  const [email1, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const Auth = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (email1.trim() === "") {
      setError("Username cannot be empty!");
      return;
    }

    if (password.trim() === "") {
      setError("Password cannot be empty!");
      return;
    }

    try {
      const response = await postLogin(email1, password);

      if (!response || !response.token) {
        setError("Login failed! Please check your credentials.");
        return;
      }

      Auth!.login(response);
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Login failed! Please check your credentials.");
    }
  };

  return (
    <>
      <h1>Login Page</h1>

      <form onSubmit={handleSubmit}>
        <TextField
          type="text"
          id="username"
          label="Email"
          value={email1}
          onChange={(e) => setEmail(e.target.value)}
          variant="outlined"
          margin="normal"
          fullWidth
        />

        <TextField
          type="password"
          id="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          variant="outlined"
          margin="normal"
          fullWidth
        />

        {error && <ErrorMessage message={error} />}

        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default LoginPage;

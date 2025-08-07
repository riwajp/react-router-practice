import { useAuth } from "../services/auth";
import { useNavigate } from "react-router";
import { type Role } from "../types";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleLogin(role: string) {
    login({ name: "User", role: role as Role });
    navigate(`/${role}/dashboard`);
  }

  return (
    <div className="login-container">
      <h2 className="login-title">Login as:</h2>
      <div className="login-buttons">
        <button className="button" onClick={() => handleLogin("farmer")}>
          Farmer
        </button>
        <button className="button" onClick={() => handleLogin("agronomist")}>
          Agronomist
        </button>
        <button className="button" onClick={() => handleLogin("admin")}>
          Admin
        </button>
      </div>
    </div>
  );
}

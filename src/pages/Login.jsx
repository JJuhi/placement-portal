import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (role) => {
    if (role === "student") {
      navigate("/student");
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Clinical Placement Portal</h2>
        <p className="subtitle">Sign in to continue</p>

        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />

        <button
          className="student-btn"
          onClick={() => handleLogin("student")}
        >
          Login as Student
        </button>

        <button
          className="admin-btn"
          onClick={() => handleLogin("admin")}
        >
          Login as Admin
        </button>
      </div>
    </div>
  );
}

export default Login;


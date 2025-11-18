import { useState } from "react";
import api from "./api";
import { useNavigate } from "react-router-dom";


function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    if (!email || !password) {
      setError("Please enter both email and password");
      setLoading(false);
      return;
    }
    try {
      const res = await api.post("/login", { email, password });
      const data = res.data as { token: string };
      localStorage.setItem("token", data.token);
      navigate("/home");
    } catch (error: any) {
      if (error.response?.status === 401) {
        setError("Invalid email or password. Please try again or register.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <div className="container">
        <div className="header">
          <h1>WELCOME</h1>
          <div className="toggle">
            <button className="active">Login</button>
            <button onClick={() => navigate("/register")}>Register</button>
          </div>
        </div>

        <div className="card">
          <h2>Login</h2>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button onClick={handleLogin}>Login</button>
          {loading && <div className="spinner">Loading...</div>}
          {error && <div className="error">{error}</div>}
        </div>
      </div>
    </>
  );
}

export default Login;
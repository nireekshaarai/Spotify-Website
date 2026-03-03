
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Password() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!password.trim()) {
      setError("Please enter your password");
      return;
    }

    setError("");
    navigate("/"); 
  };

  return (
    <div className="spotify-login">
      <div className="login-box">
        <h1>Enter your password</h1>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error-text">{error}</p>}

        <button
          className="continue-btn"
          onClick={handleLogin}
          disabled={!password.trim()}
        >
          Log in
        </button>
      </div>
    </div>
  );
}
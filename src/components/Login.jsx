
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

 
  const isValidEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handleContinue = () => {
    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    navigate("/password"); 
  };

  return (
    <div className="spotify-login">
      <div className="login-box">
        <div className="logo-circle">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
            alt="Spotify"
          />
        </div>

        <h1>Welcome back</h1>

        <label>Email address</label>
        <input
          type="email"                 
          value={email}
          placeholder="name@email.com"
          onChange={(e) => setEmail(e.target.value)}
        />

        {error && <p className="error-text">{error}</p>}

        <button
          className="continue-btn"
          onClick={handleContinue}
          disabled={!email.trim()}
        >
          Continue
        </button>

        <div className="divider">
          <span>or</span>
        </div>

      
        <button
          className="social-btn"
         onClick={() => navigate("/phone")}
        >
          📱 Continue with phone number
        </button>

       
        <button
          className="social-btn"
          onClick={() =>
            window.location.href = "https://accounts.google.com/signin"
          }
        >
          Continue with Google
        </button>

        <button
          className="social-btn"
          onClick={() =>
            window.location.href = "https://www.facebook.com/login"
          }
        >
          Continue with Facebook
        </button>

        <button
          className="social-btn"
          onClick={() =>
            window.location.href = "https://appleid.apple.com/sign-in"
          }
        >
          Continue with Apple
        </button>
      </div>
    </div>
  );
}
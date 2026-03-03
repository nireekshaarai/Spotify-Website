import { useState } from "react";

export default function SignUp() {
  const [method, setMethod] = useState("email"); 
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  
  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  
  const isValidPhone = (value) => /^[6-9]\d{9}$/.test(value);

  const handleContinue = () => {
    if (method === "email") {
      if (!email.trim()) {
        setError("Email is required");
        return;
      }
      if (!isValidEmail(email)) {
        setError("Enter a valid email address");
        return;
      }
    } else {
      if (!phone.trim()) {
        setError("Phone number is required");
        return;
      }
      if (!isValidPhone(phone)) {
        setError("Phone number must be 10 digits starting with 6-9");
        return;
      }
    }

    setError("");
    alert(
      `Signed up successfully with ${method === "email" ? email : phone}!`
    );
   
  };

  return (
    <div className="spotify-login">
      <div className="login-box">
        <h1>Create your account</h1>

        
        <div style={{ margin: "16px 0" }}>
          <button
            style={{
              marginRight: 8,
              fontWeight: method === "email" ? "bold" : "normal",
            }}
            onClick={() => setMethod("email")}
          >
            Email
          </button>
          <button
            style={{
              fontWeight: method === "phone" ? "bold" : "normal",
            }}
            onClick={() => setMethod("phone")}
          >
            Phone
          </button>
        </div>

        {method === "email" ? (
          <>
            <label>Email address</label>
            <input
              type="email"
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </>
        ) : (
          <>
            <label>Phone number</label>
            <input
              type="tel"
              placeholder="Enter 10-digit phone number"
              value={phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                if (value.length <= 10) setPhone(value);
              }}
            />
          </>
        )}

        {error && <p className="error-text">{error}</p>}

        <button
          className="continue-btn"
          onClick={handleContinue}
          disabled={
            (method === "email" && !isValidEmail(email)) ||
            (method === "phone" && !isValidPhone(phone))
          }
        >
          Continue
        </button>

        <div className="divider">
          <span>or</span>
        </div>

      
        <button
          className="social-btn"
          onClick={() =>
            window.location.href = "https://accounts.google.com/signup"
          }
        >
          Continue with Google
        </button>

        <button
          className="social-btn"
          onClick={() =>
            window.location.href = "https://appleid.apple.com/account"
          }
        >
          Continue with Apple
        </button>
      </div>
    </div>
  );
}
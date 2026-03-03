
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PhoneLogin() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

 
  const handleChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); 

    if (value.length <= 10) {
      setPhone(value);
    }
  };

  const handleContinue = () => {
    if (phone.length !== 10) {
      setError("Phone number must be exactly 10 digits");
      return;
    }

    setError("");
    navigate("/"); 
  };

  return (
    <div className="spotify-login">
      <div className="login-box">
        <h1>Continue with phone number</h1>

        <label>Phone number</label>
        <input
          type="tel"
          placeholder="Enter 10-digit phone number"
          value={phone}
          onChange={handleChange}
          inputMode="numeric"   
          pattern="[0-9]*"
        />

        {error && <p className="error-text">{error}</p>}

        <button
          className="continue-btn"
          onClick={handleContinue}
          disabled={phone.length !== 10}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
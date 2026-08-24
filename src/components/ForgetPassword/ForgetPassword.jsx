import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleGetOtp = (e) => {
    e.preventDefault();

    if (!email) return;

    // Pass the email forward so the OTP screen can show it
    // and the OTP screen can pass it on to Reset Password.
    navigate("/otp", { state: { email } });
  };

  return (
    <div className="auth-page">
      {/* ================= LEFT SECTION ================= */}

      <div className="auth-left">
        <div className="auth-overlay"></div>

        <div className="hero-content">
          <h2>Find Your Sweet Home</h2>

          <p>Schedule your site visit in just a few clicks</p>
        </div>
      </div>

      {/* ================= RIGHT SECTION ================= */}

      <div className="auth-right">
        <form className="forgot-card" onSubmit={handleGetOtp}>
          {/* Company Name */}

          <h1 className="company-name" id="fcompany">
            Company Name
          </h1>

          {/* Forgot Password */}

          <h2 className="forgot-title">
            Forgot
            <br />
            Password?
          </h2>

          {/* Description */}

          <p className="forgot-description">
            Enter your registered email address
          </p>

          {/* Email */}

          <div className="form-group">
            <label htmlFor="forgot-email">Enter Email Address</label>

            <input
              id="forgot-email"
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Back To Login */}

          <p className="back-login">
            Go back to <Link to="/login">Login</Link>
          </p>

          {/* OTP */}

          <button type="submit" className="otp-button">
            Get OTP
          </button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;

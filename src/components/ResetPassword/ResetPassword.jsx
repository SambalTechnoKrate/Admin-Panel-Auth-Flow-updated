import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  // Carried over from the OTP screen
  const email = location.state?.email;
  const otp = location.state?.otp;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");

    // In a real app, this is where the email/otp/password would be sent to the API
    navigate("/password-reset-success", { state: { email, otp } });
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
        <form className="login-card" onSubmit={handleSubmit}>
          {/* Company Name */}

          <h1 className="company-name" id="fcompany">
            Company Name
          </h1>

          {/* Reset Password */}

          <h2 className="reset-title">Reset Password</h2>

          {/* Description */}

          <p className="reset-description">
            Set a new password to access your
            <br />
            account
          </p>

          {/* New Password */}

          <div className="form-group">
            <label htmlFor="new-password">Enter New Password</label>

            <div className="password-box">
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                👁
              </button>
            </div>
          </div>

          {/* Confirm Password */}

          <div className="form-group">
            <label htmlFor="confirm-password">Confirm New Password</label>

            <div className="password-box">
              <input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                👁
              </button>
            </div>
          </div>

          {/* Error */}

          {error && <p className="form-error">{error}</p>}

          {/* Back To Login */}

          <p className="back-login">
            Go back to <Link to="/login">Login</Link>
          </p>

          {/* Submit */}

          <button type="submit" className="login-button">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;

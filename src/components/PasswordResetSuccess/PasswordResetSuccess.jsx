import { useNavigate } from "react-router-dom";

function PasswordResetSuccess() {
  const navigate = useNavigate();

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
        <div className="success-card">
          {/* Company Name */}

          <h1 className="company-name" id="fcompany">
            Company Name
          </h1>

          {/* Success Icon */}

          <div className="success-icon">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="#ffffff"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Message */}

          <h2 className="success-title">Password Reset Successfully!</h2>

          {/* Login Now */}

          <button
            type="button"
            className="login-button"
            onClick={() => navigate("/login")}
          >
            Login Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default PasswordResetSuccess;

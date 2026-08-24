import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const OTP_LENGTH = 4;
const RESEND_SECONDS = 120;

function OTP() {
  const navigate = useNavigate();
  const location = useLocation();

  // Email comes from the Forgot Password screen (if user skipped it, fall back to placeholder)
  const email = location.state?.email || "emailaddress@gmail.com";

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputRefs = useRef([]);

  // Countdown timer
  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTime = (totalSeconds) => {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleChange = (value, index) => {
    // Only allow single digits
    if (!/^[0-9]?$/.test(value)) return;

    const nextOtp = [...otp];
    nextOtp[index] = value;
    setOtp(nextOtp);

    // Auto-focus next box
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;

    const nextOtp = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((digit, i) => (nextOtp[i] = digit));
    setOtp(nextOtp);

    const lastIndex = Math.min(pasted.length, OTP_LENGTH) - 1;
    inputRefs.current[lastIndex]?.focus();
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setOtp(Array(OTP_LENGTH).fill(""));
    setSecondsLeft(RESEND_SECONDS);
    inputRefs.current[0]?.focus();
  };

  const isComplete = otp.every((digit) => digit !== "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isComplete) return;

    // Carry email + otp forward to Reset Password screen
    navigate("/reset-password", { state: { email, otp: otp.join("") } });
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
        <form className="forgot-card" onSubmit={handleSubmit}>
          {/* Company Name */}

          <h1 className="company-name">Company Name</h1>

          {/* Enter OTP */}

          <h2 className="otp-title">Enter OTP</h2>

          {/* Description */}

          <p className="otp-description">
            We've sent an verification code to
            <br />
            {email}
          </p>

          {/* OTP Boxes */}

          <div className="otp-boxes" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                className="otp-box"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>

          {/* Resend Code */}

          <p className="resend-text">
            Didn't receive any code?{" "}
            <button
              type="button"
              className="resend-link"
              onClick={handleResend}
              disabled={secondsLeft > 0}
            >
              Resend Code
            </button>
          </p>

          {/* Timer */}

          <p className="otp-timer">
            {secondsLeft > 0 ? `${formatTime(secondsLeft)} Sec` : "You can resend now"}
          </p>

          {/* Back To Login */}

          <p className="back-login">
            Go back to <Link to="/login">Login</Link>
          </p>

          {/* Submit */}

          <button type="submit" className="otp-button" disabled={!isComplete}>
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default OTP;

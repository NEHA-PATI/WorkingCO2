import React, { useEffect, useRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";
import "@features/auth/styles/Forgot.css";
import { fireToast } from "@shared/utils/toastService";
import { ENV } from "@config/env";

const ResetPassword = () => {
  const { token } = useParams();   // 👈 ye missing tha!
  const API_URL = ENV.AUTH_SERVICE_URL;
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const redirectTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(redirectTimerRef.current), []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ❌ password mismatch
    if (!password || password !== confirm) {
      fireToast("RESET.MISMATCH", "error");
      return;
    }

    try {   // ✅ TRY START

      const res = await fetch(`${API_URL}/api/v1/auth/password/reset/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword: password }),
      });

      if (!res.ok) {
        fireToast("RESET.INVALID", "error");
        return;
      }

      // ✅ success
      fireToast("RESET.SUCCESS", "success");

      redirectTimerRef.current = setTimeout(() => {
        navigate("/", { replace: true });
      }, 1200);

      // eslint-disable-next-line no-unused-vars
    } catch (err) {   // ✅ ab catch valid hai
      fireToast("API.NETWORK", "error");
    }
  };

  return (
    <div className="auth-page">
      <h2>Create New Password</h2>

      <form onSubmit={handleSubmit}>
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
          </button>
        </div>

        <div className="password-field">
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirm((s) => !s)}
            aria-label={showConfirm ? "Hide password" : "Show password"}
            title={showConfirm ? "Hide password" : "Show password"}
          >
            {showConfirm ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
          </button>
        </div>

        <button type="submit">Enter</button>
      </form>
    </div>
  );
};

export default ResetPassword;

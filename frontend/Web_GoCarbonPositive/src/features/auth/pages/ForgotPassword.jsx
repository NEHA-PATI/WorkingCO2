import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "@features/auth/styles/Forgot.css";
import { fireToast } from "@shared/utils/toastService";
import { authApiClient } from "@shared/utils/apiClient";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigateTimerRef = useRef(null);

  useEffect(() => () => {
    if (navigateTimerRef.current) clearTimeout(navigateTimerRef.current);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      fireToast("FORGOT.EMPTY_EMAIL", "warning");
      return;
    }

    if (loading) return;

    setLoading(true);

    try {
      await authApiClient.post("/auth/password/forgot-password", { email });

      fireToast("FORGOT.LINK_SENT", "success");

      navigateTimerRef.current = setTimeout(() => {
        navigate("/", { replace: true });
      }, 2000);

    } catch (err) {
      console.error("Forgot password error:", err.message);
      fireToast("API.NETWORK", "error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <h2>Forgot Password</h2>
      <p>Enter your email address</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Enter"}
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;

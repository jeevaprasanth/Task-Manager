import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "firebase/auth";
import { auth } from "../firebase";
import OtpLogin from "./OtpLogin";

function Login({ goToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      alert(err.message);
    }
  };

  const resetPassword = async () => {
    if (!email) return alert("Enter email first");
    await sendPasswordResetEmail(auth, email);
    alert("Password reset email sent");
  };

  // 🔥 OTP SCREEN
  if (showOtp) {
    return (
      <div className="container vh-100 d-flex justify-content-center align-items-center">
        <div className="card p-4 shadow" style={{ maxWidth: 400 }}>
          <OtpLogin />
          <button
            className="btn btn-link mt-3"
            onClick={() => setShowOtp(false)}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    );
  }

  // 🔥 NORMAL LOGIN SCREEN
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ maxWidth: 400 }}>
        <h4 className="text-center mb-3">Login</h4>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            className="form-control mb-2"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-2"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-100 mb-2">
            Login
          </button>
        </form>

        <button className="btn btn-link w-100" onClick={resetPassword}>
          Forgot Password?
        </button>

        {/* 🔥 OTP BUTTON */}
        <button
          className="btn btn-outline-success w-100 mt-2"
          onClick={() => setShowOtp(true)}
        >
          📱 Login with OTP
        </button>

        <p className="text-center mt-3">
          No account?{" "}
          <button className="btn btn-link p-0" onClick={goToSignup}>
            Signup
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;

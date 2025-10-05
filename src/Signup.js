import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import PuzzleBackground from "./PuzzleBackground";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup details:", { email, password });

    // ✅ After successful signup, go to login page
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account 🆕</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter email"

            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Sign Up</button>
        </form>
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}





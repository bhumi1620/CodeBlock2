import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import PuzzleBackground from "./PuzzleBackground";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login details:", { email, password });

    // ✅ Navigate to workspace after login
    navigate("/workspace");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login to CodeBlocking 🧩</h2>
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
          <button type="submit">Login</button>
        </form>
        <p>
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  )};
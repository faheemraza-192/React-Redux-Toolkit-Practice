"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../store/authSlice";
import type { RootState, AppDispatch } from "../store/store";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogin = () => {
    if (email) {
      dispatch(login({ email }));
      setEmail(""); // clear input
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="login-container">
      {/* Header portion */}
      <h1 className="login-title">My App</h1>
      {user ? (
        <p className="login-welcome">Welcome, {user.email}</p>
      ) : (
        <p className="login-welcome">Please log in</p>
      )}

      <hr className="login-divider" />

      {/* Login form */}
      {isLoggedIn ? (
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <div className="login-form">
          <input
            type="email"
            value={email}
            placeholder="Enter email"
            className="login-input"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      )}
    </div>
  );
}

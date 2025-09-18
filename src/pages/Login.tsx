import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ Email validation (format + domain check)
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return false;

    const allowedDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];
    const domain = email.split("@")[1]?.toLowerCase();

    return allowedDomains.includes(domain);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Empty check
    if (!email || !password) {
      setError("⚠️ Please fill all the fields.");
      return;
    }

    // ✅ Email validation
    if (!isValidEmail(email)) {
      setError("⚠️ Please enter a valid email address (e.g., example@gmail.com).");
      return;
    }

    console.log("Login data:", { email, password });

    // ✅ Admin shortcut (hardcoded)
    if (email === "admin@gmail.com" && password === "123456") {
      navigate("/admindashboard"); // 🔑 Admin redirect
      return;
    }

    // ✅ Normal user → Categories page
    navigate("/categories");
  };

  return (
    <div
      className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: '"Spline Sans", "Noto Sans", sans-serif' }}
    >
      {/* Header */}
      <header className="flex items-center border-b border-solid border-b-[#f5f5f0] px-10 py-3">
        <Link to="/" className="flex items-center gap-4 text-[#181811]">
<div className="flex items-center gap-2 text-[#181811]">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
              >
                <path
                  d="M24 45.8C19.7 45.8 15.5 44.5 11.9 42.1C8.3 39.7 5.5 36.3 3.9 32.3C2.2 28.4 1.8 24 2.6 19.7C3.5 15.5 5.5 11.6 8.6 8.6C11.6 5.5 15.5 3.5 19.7 2.6C24 1.8 28.4 2.2 32.3 3.9C36.3 5.5 39.7 8.3 42.1 11.9C44.5 15.5 45.8 19.7 45.8 24H24V45.8Z"
                  fill="currentColor"
                />
              </svg>
              <h2 className="text-lg font-bold">FlashCards</h2>
            </div>        </Link>
      </header>

      {/* Login Form */}
      <div className="px-40 flex flex-1 justify-center py-5">
        <div className="flex w-full max-w-[512px] flex-col py-5">
          <h2 className="text-center text-[28px] font-bold pb-3 pt-5">
            Welcome back
          </h2>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-center text-sm font-medium mb-2">
              {error}
            </p>
          )}

          <form onSubmit={handleLogin}>
            <div className="px-4 py-3">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="h-14 w-full rounded-xl bg-[#f5f5f0] p-4"
              />
            </div>

            <div className="px-4 py-3">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="h-14 w-full rounded-xl bg-[#f5f5f0] p-4"
              />
            </div>

            <p className="px-4 text-sm text-[#8c8b5f] underline cursor-pointer">
              Forgot password?
            </p>

            <div className="px-4 py-3">
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#f9f506] font-bold"
              >
                Log in
              </button>
            </div>
          </form>

          <p className="px-4 text-center text-sm text-[#8c8b5f] underline">
            Don’t have an account?{" "}
            <Link to="/signup" className="font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

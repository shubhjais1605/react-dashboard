import React, { useState } from "react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("⚠ Please enter both email and password.");
      return;
    }
    setError("");
    alert(`Logged in as ${email} (mock login)`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 flex justify-center items-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">🔑 Login</h1>

        <form className="flex flex-col gap-5" onSubmit={handleLogin}>
          <label className="flex flex-col">
            <span className="font-semibold text-gray-700 mb-1">Email</span>
            <input
              type="email"
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </label>

          <label className="flex flex-col">
            <span className="font-semibold text-gray-700 mb-1">Password</span>
            <input
              type="password"
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </label>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl mt-4 transition font-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-500 text-center mt-6">
          Don't have an account?{" "}
          <a href="#" className="text-blue-600 hover:underline font-semibold">
            Sign up
          </a>
        </p>
      </motion.div>
    </div>
  );
}

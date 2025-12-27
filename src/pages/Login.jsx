import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome ${email}`);
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-6">
      {/* Left side 3D image */}
      <div className="hidden md:flex w-1/2 justify-center items-center">
        <img
          src="img/login.jpeg"
          alt="3D login illustration"
          className="max-w-md w-full drop-shadow-2xl rounded-3xl"
        />
      </div>

      {/* Right side Login form */}
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm md:max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Login 👋
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          <div className="flex justify-between mt-1 text-sm text-blue-600">
            <Link to="/signup" className="hover:underline">
              Sign Up
            </Link>
            <Link to="/ForgetPass" className="hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="mt-2 bg-gradient-to-r from-blue-600 to-indigo-500 text-white p-3 rounded-md font-semibold hover:scale-[1.02] transition-transform duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </section>
  );
}

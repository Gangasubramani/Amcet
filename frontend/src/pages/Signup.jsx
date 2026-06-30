import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const { role } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/signup", {
        name,
        email,
        password,
        role,
      });

      alert("Signup successful! Please login.");
      navigate(`/login/${role}`);
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
                 bg-slate-50 dark:bg-slate-900
                 text-gray-900 dark:text-gray-100
                 transition-colors duration-300 p-4"
    >
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md space-y-5
                   bg-white dark:bg-slate-800
                   p-8 rounded-xl shadow-lg
                   transition-colors duration-300"
      >
        <h2 className="text-2xl font-bold text-center">
          {role.charAt(0).toUpperCase() + role.slice(1)} Sign Up
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-3 rounded-lg
                     border border-gray-300 dark:border-gray-600
                     bg-white dark:bg-slate-700
                     focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 rounded-lg
                     border border-gray-300 dark:border-gray-600
                     bg-white dark:bg-slate-700
                     focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 rounded-lg
                     border border-gray-300 dark:border-gray-600
                     bg-white dark:bg-slate-700
                     focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700
                     text-white py-3 rounded-lg
                     transition"
        >
          Sign Up
        </button>

        <p className="text-sm text-center text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            to={`/login/${role}`}
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const { role } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "student") {
        navigate("/student/dashboard");
      } else if (res.data.user.role === "staff") {
        navigate("/staff/dashboard");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-slate-50 dark:bg-slate-900 
                    text-gray-900 dark:text-gray-100 
                    transition-colors duration-300 p-4">

      <form
        onSubmit={handleLogin}
        className="w-full max-w-md space-y-5 
                   bg-white dark:bg-slate-800 
                   p-8 rounded-xl shadow-lg 
                   transition-colors duration-300"
      >
        <h2 className="text-2xl font-bold text-center">
          {role ? role.charAt(0).toUpperCase() + role.slice(1) : ""} Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 rounded-lg 
                     border border-gray-300 dark:border-gray-600
                     bg-white dark:bg-slate-700
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 
                     text-white py-3 rounded-lg 
                     transition disabled:bg-gray-400"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-center text-gray-500 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            to={`/signup/${role}`}
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
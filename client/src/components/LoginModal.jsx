import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function LoginModal({ open, onClose }) {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  if (!open) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    // Admin check
    if (
      email === import.meta.env.VITE_ADMIN_EMAIL &&
      password === import.meta.env.VITE_ADMIN_PASSWORD
    ) {
      login(null, null, true); // admin login
      navigate("/AdminPanel"); // Redirect to admin panel
      onClose();
      return;
    }

    // Regular user login
    try {
      setLoading(true);
      setError("");

      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, { email, password });

      login(res.data.user, res.data.token);
      setLoading(false);
      onClose();
      navigate("/ClientPanel");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-8 rounded-xl w-[400px] relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-white text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl text-cyan-400 mb-4">Login</h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="p-2 rounded bg-black border border-cyan-400 text-white"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="p-2 rounded bg-black border border-cyan-400 text-white"
          />

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="submit"
            className="bg-cyan-400 text-black py-2 rounded"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CircularProgress } from "@mui/material";

export default function SignUpModal({ onClose }) {
  const initialForm = {
    userName: "",
    email: "",
    companyName: "",
    password: "",
  };

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { userName, email, companyName, password } = formData;

    // Validation
    if (!userName || !email || !password) {
      toast.error("Please fill all required fields!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/users/createUser`,
        formData
      );

      toast.success(res.data.message || "User registered successfully!");
      setLoading(false);
      handleClose(); // reset & close modal
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Signup failed!");
      setLoading(false);
    }
  };

  // Handle modal close + reset form
  const handleClose = () => {
    setFormData(initialForm); // clear all input fields
    onClose(); // call parent close
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-8 rounded-xl w-[400px] relative">
        {/* CLOSE BUTTON */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-3 text-white text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl text-cyan-400 mb-4">Sign Up</h2>

        {/* FORM */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="userName"
            placeholder="Name"
            value={formData.userName}
            onChange={handleChange}
            className="p-2 rounded bg-black border border-cyan-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="p-2 rounded bg-black border border-cyan-400"
          />
          <input
            type="text"
            name="companyName"
            placeholder="Company"
            value={formData.companyName}
            onChange={handleChange}
            className="p-2 rounded bg-black border border-cyan-400"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="p-2 rounded bg-black border border-cyan-400"
          />

          <button
            type="submit"
            className="bg-cyan-400 text-black py-2 rounded flex justify-center items-center gap-2"
            disabled={loading}
          >
            {loading && <CircularProgress size={20} color="inherit" />}
            Submit
          </button>
        </form>

        {/* Toast Container */}
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
}
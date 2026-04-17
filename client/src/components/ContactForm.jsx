import React, { useState } from "react";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContactForm() {

  const initialForm = {
    userName: "",
    email: "",
    userMessage: ""
  };

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { userName, email, userMessage } = formData;

    // Validation
    if (!userName || !email || !userMessage) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/contact/createContact`,
        formData
      );

      toast.success(res.data.message || "Message sent successfully!");

      // ✅ clear fields
      setFormData(initialForm);

      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Something went wrong!");
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "auto",
        background: "#0f172a",
        padding: "35px",
        borderRadius: "12px",
        border: "1px solid #38bdf8",
        boxShadow: "0 0 20px #38bdf8",
        transition: "transform 0.3s, box-shadow 0.3s",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(56,189,248,0.5)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 0 20px #38bdf8";
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px"
        }}
      >
        <input
          type="text"
          name="userName"
          placeholder="Your Name"
          value={formData.userName}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          rows="4"
           name="userMessage" 
          placeholder="Your Message"
          value={formData.userMessage}
          onChange={handleChange}
          style={inputStyle}
        ></textarea>

        <button
          type="submit"
          style={btnStyle}
          disabled={loading}
        >
          {loading && <CircularProgress size={20} color="inherit" />}
          {loading ? " Sending..." : "Send Message"}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #38bdf8",
  background: "#020617",
  color: "white",
  outline: "none",
  boxShadow: "0 0 8px #38bdf8",
};

const btnStyle = {
  background: "#38bdf8",
  border: "none",
  padding: "12px",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",
  color: "white",
  boxShadow: "0 0 15px #38bdf8",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px"
};

export default ContactForm;
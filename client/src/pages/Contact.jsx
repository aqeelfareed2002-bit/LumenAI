import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import SignUpModal from "../components/SignUpModal";
import BookDemoModal from "../components/BookDemoModal";
import LoginModal from "../components/LoginModal";
import { useState } from "react";

function Contact() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showBookDemo, setShowBookDemo] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  return (
    <>
      <Header
        onSignUpClick={() => setShowSignUp(true)}
        onLoginClick={() => setShowLogin(true)}
        onBookDemoClick={() => setShowBookDemo(true)} />

      <div
        style={{
          background: "#020617",
          color: "white",
          minHeight: "100vh",
          padding: "60px 20px"
        }}
      >
        {/* Page Heading */}
        <h1
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "20px",
            color: "#38bdf8",
            textShadow: "0 0 10px #38bdf8"
          }}
        >
          Contact Us
        </h1>

        <p
          style={{
            textAlign: "center",
            maxWidth: "700px",
            margin: "auto",
            marginBottom: "50px",
            color: "#cbd5f5"
          }}
        >
          Have a project idea or want to collaborate? Fill out the form below
          and we will get back to you as soon as possible.
        </p>

        {/* Informative Cards */}
        <div
          style={{
            display: "flex",
            gap: "25px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "60px"
          }}
        >
          <div
            style={{
              ...cardGreen,
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(34,197,94,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 15px #22c55e";
            }}
          >
            <h3 style={{ color: "#22c55e" }}>🚀 Fast Response</h3>
            <p style={{ color: "#cbd5f5" }}>
              We usually respond within 24 hours to all project inquiries.
            </p>
          </div>

          <div
            style={{
              ...cardBlue,
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(56,189,248,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 15px #38bdf8";
            }}
          >
            <h3 style={{ color: "#38bdf8" }}>💡 Creative Ideas</h3>
            <p style={{ color: "#cbd5f5" }}>
              Our team transforms ideas into modern digital solutions.
            </p>
          </div>

          <div
            style={{
              ...cardPurple,
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(168,85,247,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 15px #a855f7";
            }}
          >
            <h3 style={{ color: "#a855f7" }}>🤝 Collaboration</h3>
            <p style={{ color: "#cbd5f5" }}>
              We collaborate closely with clients for the best results.
            </p>
          </div>
        </div>

        {/* Contact Form Component */}
        <ContactForm />
      </div>

      <Footer />
      {showSignUp && (
        <SignUpModal onClose={() => setShowSignUp(false)} />
      )}

      {showLogin && (console.log("Modal Rendered"), <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />)}
      {showBookDemo && (
        <BookDemoModal onClose={() => setShowBookDemo(false)} />
      )}
    </>
  );
}

const baseCard = {
  background: "#0f172a",
  padding: "25px",
  width: "260px",
  borderRadius: "12px",
  border: "1px solid"
};

const cardGreen = {
  ...baseCard,
  borderColor: "#22c55e",
  boxShadow: "0 0 15px #22c55e"
};

const cardBlue = {
  ...baseCard,
  borderColor: "#38bdf8",
  boxShadow: "0 0 15px #38bdf8"
};

const cardPurple = {
  ...baseCard,
  borderColor: "#a855f7",
  boxShadow: "0 0 15px #a855f7"
};

export default Contact;
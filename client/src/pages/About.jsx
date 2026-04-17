import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import aboutImage from "../assets/about.jpg";
import SignUpModal from "../components/SignUpModal";
import BookDemoModal from "../components/BookDemoModal";
import LoginModal from "../components/LoginModal";
import { useState } from "react";

function About() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showBookDemo, setShowBookDemo] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  return (
    <div style={{ background: "#0f172a", color: "white", minHeight: "100vh" }}>

      <Header
        onSignUpClick={() => setShowSignUp(true)}
        onLoginClick={() => setShowLogin(true)}
        onBookDemoClick={() => setShowBookDemo(true)} />

      {/* Hero Section */}
      <div style={{ textAlign: "center", padding: "60px 20px" }}>
        <h1 style={{ fontSize: "40px", color: "#22d3ee" }}>
          About LumenAI
        </h1>

        <p style={{ maxWidth: "700px", margin: "20px auto", color: "#cbd5e1" }}>
          LumenAI is a modern technology company focused on AI powered
          digital products, scalable web solutions and innovative
          technology services.
        </p>
      </div>

      {/* Main Section */}
      <div style={{
        display: "flex",
        gap: "40px",
        padding: "40px",
        justifyContent: "center",
        flexWrap: "wrap"
      }}>

        {/* Image */}
        <div
          style={{
            width: "350px",
            borderRadius: "12px",
            overflow: "hidden",
            cursor: "pointer",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            boxShadow: "0 0 15px #22d3ee"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 15px 35px rgba(0, 255, 255, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 0 15px #22d3ee";
          }}
        >
          <img
            src={aboutImage}
            alt="Devera"
            style={{
              width: "100%",
              display: "block",
              borderRadius: "12px"
            }}
          />
        </div>

        {/* About Card */}
        <div
          style={{
            background: "#1e293b",
            padding: "30px",
            borderRadius: "10px",
            maxWidth: "400px",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            cursor: "pointer",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-10px)";
            e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 255, 255, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";
          }}
        >
          <h2 style={{ color: "#22d3ee" }}>About LumenAI</h2>
          <p style={{ color: "#cbd5e1", lineHeight: "1.6" }}>
            Founded with the vision to innovate in technology,
            LumenAI specializes in AI development, modern web
            platforms and enterprise software solutions.
            Our goal is to deliver powerful digital products
            that help businesses grow faster.
          </p>
        </div>

      </div>

      {/* Extra Cards */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          justifyContent: "center",
          flexWrap: "wrap",
          paddingBottom: "80px"
        }}
      >
        {[
          {
            title: "Our Mission",
            text: "Deliver innovative AI and software solutions for businesses worldwide."
          },
          {
            title: "Our Team",
            text: "Skilled developers and designers building modern digital experiences."
          },
          {
            title: "Location",
            text: "Plot C25, A1 Block\nValencia Town Lahore"
          }
        ].map((card, i) => (
          <div
            key={i}
            style={{
              background: "#1e293b",
              padding: "25px",
              borderRadius: "10px",
              width: "250px",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
              boxShadow: "0 0 8px rgba(0,0,0,0.2)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0, 255, 255, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 8px rgba(0,0,0,0.2)";
            }}
          >
            <h3 style={{ color: "#22d3ee", marginBottom: "10px" }}>{card.title}</h3>
            <p style={{ color: "#cbd5e1", whiteSpace: "pre-line" }}>{card.text}</p>
          </div>
        ))}
      </div>
      <Footer />
      {showSignUp && (
        <SignUpModal onClose={() => setShowSignUp(false)} />
      )}

      {showLogin && (console.log("Modal Rendered"), <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />)}

      {showBookDemo && (
        <BookDemoModal onClose={() => setShowBookDemo(false)} />
      )}

    </div>
  );
}

export default About;
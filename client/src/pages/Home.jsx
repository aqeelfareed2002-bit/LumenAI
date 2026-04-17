import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import FeatureCard from "../components/FeatureCard";
import SignUpModal from "../components/SignUpModal";
import BookDemoModal from "../components/BookDemoModal";
import LoginModal from "../components/LoginModal";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { Skeleton } from "@mui/material";

export default function Home() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showBookDemo, setShowBookDemo] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const { user, isAdmin } = useAuth(); // get isAdmin

  const fetchProjects = async () => {
    try {
      setLoadingProjects(true);
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/projects/all`);
      setProjects(data || []);
    } catch (err) {
      console.error(err);
      setProjects([]);
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleBookDemo = () => {
    if (user) {
      setShowBookDemo(true);
    } else {
      setShowLogin(true);
    }
  };

  const handleAdminPanel = () => {
    window.location.href = "/AdminPanel"; // navigate to admin panel
  };

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      <Header
        onSignUpClick={() => setShowSignUp(true)}
        onLoginClick={() => setShowLogin(true)}
        onBookDemoClick={() => setShowBookDemo(true)}
      />

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">

        <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 blur-3xl rounded-full top-10 left-10"></div>
        <div className="absolute w-[300px] h-[300px] bg-purple-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

        <h1 className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(0,255,255,0.7)]">
          LumenAI
        </h1>

        <p className="mt-6 text-gray-400 max-w-xl text-lg">
          Building futuristic digital solutions with performance & design.
        </p>

        <div className="flex gap-6 mt-10">
          {/* If admin, show Admin Panel button */}
          {isAdmin ? (
            <button
              onClick={handleAdminPanel}
              className="px-8 py-3 rounded-lg font-semibold border border-yellow-400 
              hover:bg-yellow-400 hover:text-black 
              shadow-[0_0_20px_rgba(255,255,0,0.7)] 
              hover:shadow-[0_0_40px_rgba(255,255,0,1)] 
              transition duration-300"
            >
              Admin Dashboard
            </button>
          ) : (
            <>
              <button
                onClick={() => setShowSignUp(true)}
                className="px-8 py-3 rounded-lg font-semibold text-black 
                bg-cyan-400 hover:bg-cyan-300 
                shadow-[0_0_20px_rgba(0,255,255,0.7)] 
                hover:shadow-[0_0_40px_rgba(0,255,255,1)] 
                transition duration-300"
              >
                Sign Up
              </button>

              <button
                onClick={handleBookDemo}
                className="px-8 py-3 rounded-lg font-semibold border border-blue-400 
                hover:bg-blue-400 hover:text-black 
                shadow-[0_0_15px_rgba(0,150,255,0.6)] 
                hover:shadow-[0_0_35px_rgba(0,150,255,1)] 
                transition duration-300"
              >
                Book Demo
              </button>
            </>
          )}
        </div>
      </section>

      {/* PROJECTS */}
      {(loadingProjects || projects.length > 0) && (
        <section className="bg-gray-900 py-20 px-6">
          <h2 className="text-4xl text-center font-bold text-cyan-400 mb-12">
            Our Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {loadingProjects
              ? [...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-800 p-4 rounded-lg">
                  <Skeleton variant="rectangular" height={160} />
                  <Skeleton variant="text" sx={{ mt: 1 }} />
                  <Skeleton variant="text" width="60%" />
                </div>
              ))
              : projects
                .filter(Boolean)
                .map((p, i) => (
                  <ProjectCard
                    key={p._id || i}
                    project={p}
                    isAdmin={false}
                  />
                ))}
          </div>
        </section>
      )}

      {/* FEATURES */}
      <section className="py-20 px-6">
        <h2 className="text-4xl text-center text-blue-400 mb-12">
          Why Choose LumenAI
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <FeatureCard title="Modern UI" description="Futuristic neon design" />
          <FeatureCard title="Scalable" description="Built for growth" />
          <FeatureCard title="Fast" description="High performance apps" />
          <FeatureCard title="Secure" description="Enterprise security" />
        </div>
      </section>

      <Footer />

      {/* MODALS */}
      {showSignUp && <SignUpModal onClose={() => setShowSignUp(false)} />}
      {showLogin && <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />}
      {showBookDemo && <BookDemoModal onClose={() => setShowBookDemo(false)} />}
    </div>
  );
}
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Header({ onSignUpClick, onLoginClick, onBookDemoClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();

  const handleBookDemo = () => {
    if (user) {
      onBookDemoClick();
    } else {
      onLoginClick();
    }
  };

  const handleAdminPanel = () => {
    navigate("/AdminPanel");
  };

  const handleClientPanel = () => {
    navigate("/ClientPanel");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-black border-b border-gray-800 shadow-[0_0_20px_rgba(0,255,255,0.15)] relative z-50">
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img
          src="src/assets/new_logo_white.png"
          alt="logo"
          className="w-8 h-8 object-contain"
        />
        <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
          LumenAI
        </h1>
      </div>

      <nav className="hidden md:flex gap-6 text-gray-300 font-medium">
        <Link to="/" className="hover:text-cyan-400 transition">Home</Link>
        <Link to="/about" className="hover:text-cyan-400 transition">About</Link>
        <Link to="/contact" className="hover:text-cyan-400 transition">Contact</Link>
      </nav>

      <div className="hidden md:flex gap-4">
        {!user && !isAdmin && (
          <>
            <button
              onClick={onLoginClick}
              className="px-5 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 shadow-md shadow-gray-500/40 transition"
            >
              Login
            </button>

            <button
              onClick={onSignUpClick}
              className="px-5 py-2 bg-cyan-400 text-black rounded-lg hover:bg-cyan-300 shadow-lg shadow-cyan-400/40 transition"
            >
              Sign Up
            </button>
          </>
        )}

        {(user || isAdmin) && (
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 shadow-md shadow-red-500/40 transition"
          >
            Logout
          </button>
        )}

        {isAdmin ? (
          <button
            onClick={handleAdminPanel}
            className="px-5 py-2 border border-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black shadow-md shadow-yellow-400/40 transition"
          >
            Admin Dashboard
          </button>
        ) : user ? (
          <>
            <button
              onClick={handleClientPanel}
              className="px-5 py-2 bg-cyan-400 text-black rounded-lg hover:bg-cyan-300 shadow-lg shadow-cyan-400/40 transition"
            >
              Dashboard
            </button>

            <button
              onClick={handleBookDemo}
              className="px-5 py-2 border border-blue-400 rounded-lg hover:bg-blue-400 hover:text-black shadow-md shadow-blue-400/40 transition"
            >
              Book Demo
            </button>
          </>
        ) : (
          <button
            onClick={handleBookDemo}
            className="px-5 py-2 border border-blue-400 rounded-lg hover:bg-blue-400 hover:text-black shadow-md shadow-blue-400/40 transition"
          >
            Book Demo
          </button>
        )}
      </div>

      <button
        className="md:hidden text-white text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-black flex flex-col items-center gap-4 py-6 border-t border-gray-800 transition-all duration-300 ease-in-out
        ${menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}
      >
        <button
          onClick={() => { navigate("/"); setMenuOpen(false); }}
          className="text-gray-300 hover:text-cyan-400 transition text-lg"
        >
          Home
        </button>

        <button
          onClick={() => { navigate("/about"); setMenuOpen(false); }}
          className="text-gray-300 hover:text-cyan-400 transition text-lg"
        >
          About
        </button>

        <button
          onClick={() => { navigate("/contact"); setMenuOpen(false); }}
          className="text-gray-300 hover:text-cyan-400 transition text-lg"
        >
          Contact
        </button>

        <div className="flex flex-col gap-3 mt-4">
          {!user && !isAdmin && (
            <>
              <button
                onClick={() => { onLoginClick(); setMenuOpen(false); }}
                className="px-5 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 shadow-md shadow-gray-500/40 transition"
              >
                Login
              </button>

              <button
                onClick={() => { onSignUpClick(); setMenuOpen(false); }}
                className="px-5 py-2 bg-cyan-400 text-black rounded-lg hover:bg-cyan-300 shadow-lg shadow-cyan-400/40 transition"
              >
                Sign Up
              </button>
            </>
          )}

          {(user || isAdmin) && (
            <button
              onClick={() => { handleLogout(); setMenuOpen(false); }}
              className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 shadow-md shadow-red-500/40 transition"
            >
              Logout
            </button>
          )}

          {isAdmin ? (
            <button
              onClick={() => { handleAdminPanel(); setMenuOpen(false); }}
              className="px-5 py-2 border border-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black shadow-md shadow-yellow-400/40 transition"
            >
              Admin Dashboard
            </button>
          ) : user ? (
            <>
              <button
                onClick={() => { handleClientPanel(); setMenuOpen(false); }}
                className="px-5 py-2 bg-cyan-400 text-black rounded-lg hover:bg-cyan-300 shadow-lg shadow-cyan-400/40 transition"
              >
                Dashboard
              </button>

              <button
                onClick={() => { handleBookDemo(); setMenuOpen(false); }}
                className="px-5 py-2 border border-blue-400 rounded-lg hover:bg-blue-400 hover:text-black shadow-md shadow-blue-400/40 transition"
              >
                Book Demo
              </button>
            </>
          ) : (
            <button
              onClick={() => { handleBookDemo(); setMenuOpen(false); }}
              className="px-5 py-2 border border-blue-400 rounded-lg hover:bg-blue-400 hover:text-black shadow-md shadow-blue-400/40 transition"
            >
              Book Demo
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
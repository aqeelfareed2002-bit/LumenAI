import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold text-cyan-400 drop-shadow-[0_0_8px_cyan]">
          Devera
        </h1>
        <nav className="space-x-6 text-gray-300">
          <Link to="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link to="/about" className="hover:text-cyan-400 transition">About Us</Link>
          <Link to="/" className="hover:text-cyan-400 transition">Projects</Link>
          <Link to="/contact" className="hover:text-cyan-400 transition">Contact Us</Link>
        </nav>
      </div>
    </header>
  );
}
import FloatingShape from "./FloatingShape";

export default function Footer() {
  return (
    <footer className="bg-gray-900 relative z-10 py-12 mt-12 text-center border-t border-gray-700">
      {/* Floating shapes */}
      <FloatingShape size={30} color="cyan" className="absolute top-0 left-1/4 opacity-50"/>
      <FloatingShape size={20} color="pink" className="absolute top-2 right-1/3 opacity-50"/>
      <FloatingShape size={40} color="purple" className="absolute bottom-0 left-1/2 opacity-50"/>

      <h3 className="text-cyan-400 font-bold text-xl mb-4 drop-shadow-[0_0_8px_cyan]">LumenAI</h3>
      <p className="text-gray-400 mb-2">© 2026 LumenAI. All rights reserved.</p>
      <p className="text-gray-400">contact@manojkari.com | +92 328 9656225</p>
      <div className="mt-4 flex justify-center space-x-4">
        <a href="#" className="text-gray-400 hover:text-cyan-400 transition">Twitter</a>
        <a href="#" className="text-gray-400 hover:text-cyan-400 transition">LinkedIn</a>
        <a href="#" className="text-gray-400 hover:text-cyan-400 transition">GitHub</a>
      </div>
    </footer>
  );
}
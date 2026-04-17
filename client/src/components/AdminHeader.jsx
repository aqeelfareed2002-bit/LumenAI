import { useNavigate } from "react-router-dom";
export default function AdminHeader() {
  const navigate = useNavigate();
  return (
    <div className="bg-black border-b border-cyan-500/30 py-6 text-center shadow-[0_0_30px_rgba(0,255,255,0.2)]">

      <div className="flex items-center justify-center gap-3">

        <h1 className="text-4xl font-extrabold 
          bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 
          text-transparent bg-clip-text">
          Welcome Admin
        </h1>

      </div>

      <p className="text-gray-400 mt-2">
        Manage your projects & demo bookings
      </p>
        {/* Home Button */}
        <div className="mt-4 flex justify-center md:pr-6">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 border border-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black shadow-md shadow-yellow-400/40 transition"
          >
            Home
          </button>
        </div>

    </div>
  );
}
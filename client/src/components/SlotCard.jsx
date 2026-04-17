export default function SlotCard({ date, time, onDelete }) {
  return (
    <div className="flex justify-between items-center p-3 
      bg-black border border-blue-400 rounded-lg 
      shadow-md shadow-blue-400/30 hover:scale-105 transition">

      <span>
        {date} — {time}
      </span>

      <button
        onClick={onDelete}
        className="text-red-400 hover:text-red-300"
      >
        ✕
      </button>
    </div>
  );
}
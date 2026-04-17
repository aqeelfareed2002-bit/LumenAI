export default function FeatureCard({ title, description }) {
  return (
    <div
      className="bg-gray-900 p-6 rounded-xl 
                 transition-transform duration-300 transform 
                 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,255,255,0.5)] cursor-pointer"
    >
      <h3 className="text-xl text-cyan-400 font-semibold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}
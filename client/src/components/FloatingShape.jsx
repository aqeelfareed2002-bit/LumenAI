import { motion } from "framer-motion";

export default function FloatingShape({ size = 20, color = "cyan", className = "" }) {
  const colors = {
    cyan: "bg-cyan-400",
    pink: "bg-pink-500",
    purple: "bg-purple-500"
  };

  return (
    <motion.div
      className={`${colors[color]} rounded-full ${className}`}
      style={{ width: size, height: size }}
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
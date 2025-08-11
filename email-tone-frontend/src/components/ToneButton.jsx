// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function ToneButton({ label, onClick, active }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className={`px-4 py-2 rounded-full m-1 transition-all duration-200 ${
        active
          ? "bg-sky-700 text-white shadow-lg"
          : "bg-gray-200 hover:bg-blue-100"
      }`}
    >
      {label}
    </motion.button>
  );
}

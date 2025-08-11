// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import bgImage from "../assets/bg_image.jpg"; // adjust path if different

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="relative text-center py-20 text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content on top */}
      <div className="relative z-10">
        <h1 className="text-5xl text-black font-bold mb-2">AI Email Tone Converter</h1>
        <p className="text-xl text-gray-700">
          Rewrite your emails in seconds — Formal, Friendly, Direct, Casual
        </p>
      </div>
    </motion.header>
  );
}

import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { ClipboardCopy, Check, Mail } from "lucide-react";

export default function OutputBox({ text, loading }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const mailtoLink = `mailto:?subject=Rewritten Email&body=${encodeURIComponent(
    text || ""
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-4 rounded-lg shadow-md border border-gray-200 flex items-start justify-between gap-2"
    >
      {loading ? (
        <p className="text-gray-500 italic">Rewriting...</p>
      ) : (
        <>
          <p className="whitespace-pre-wrap flex-1">{text || ""}</p>
          <div className="flex items-center gap-2">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="p-2 rounded-md hover:bg-gray-100 transition"
              title="Copy to clipboard"
            >
              {copied ? <Check className="text-green-500" /> : <ClipboardCopy className="text-blue-700" />}
            </button>

            {/* Send via Email Button */}
            <a
              href={mailtoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md hover:bg-gray-100 transition"
              title="Send via Email"
            >
              <Mail className="text-blue-700" />
            </a>
          </div>
        </>
      )}
    </motion.div>
  );
}

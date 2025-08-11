import { useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import ToneButton from "./components/ToneButton";
import OutputBox from "./components/OutputBox";
import UploadSection from "./components/UploadSection";

export default function App() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleToneChange = async (selectedTone) => {
    setTone(selectedTone);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/convert-tone", {
        text,
        tone: selectedTone,
      });
      setOutput(res.data.rewritten);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-700">
      <Header />

      <main className="max-w-4xl mx-auto py-6 px-4">
        <textarea
          placeholder="Paste your email here..."
          className="w-full p-4 border text-white bg-gray-600 border-gray-300 rounded-lg mb-4"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows="6"
        />

        <div className="mb-4">
          {["Formal", "Friendly", "Direct", "Casual"].map((label) => (
            <ToneButton
              key={label}
              label={label}
              onClick={() => handleToneChange(label)}
              active={tone === label}
            />
          ))}
        </div>

        <OutputBox text={output} loading={loading} />

      </main>
    </div>
  );
}

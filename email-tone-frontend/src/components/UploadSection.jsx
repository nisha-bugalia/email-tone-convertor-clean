import { useState } from "react";

export default function UploadSection() {
  const [file, setFile] = useState(null);

  return (
    <div className="my-4 border-dashed border-2 border-gray-400 p-6 rounded-lg text-center">
      <p className="mb-2">Upload image/video to showcase in your pitch:</p>
      <input
        type="file"
        accept="image/*,video/*"
        onChange={(e) => setFile(e.target.files[0])}
      />
      {file && (
        <p className="mt-2 text-sm text-gray-600">Selected: {file.name}</p>
      )}
    </div>
  );
}

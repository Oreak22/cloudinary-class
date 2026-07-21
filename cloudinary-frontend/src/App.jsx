import axios from "axios";
import React, { useState } from "react";

const App = () => {
  const [base64, setBase64] = useState("");
  const [error, setError] = useState("");
  const handleFileCollection = (e) => {
    const file = event.target.files[0];

    // Reset states if no file is selected
    if (!file) {
      setBase64("");
      setError("");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      // Complete Data URL string (e.g., data:image/png;base64,iVBOR...)
      const fullBase64String = reader.result;
      setBase64(fullBase64String);
      setError("");
    };

    reader.onerror = (err) => {
      setError("Failed to read file");
      console.error(err);
    };

    // Starts reading the file
    reader.readAsDataURL(file);
  };

  const saveFile = () => {
    axios.post("http://localhost:3100/upload", { file: base64 });
  };

  return (
    <>
      <input type="file" onChange={handleFileCollection} />
      {base64 && (
        <>
          <img src={base64} alt="" />
        </>
      )}
      <button onClick={saveFile}> save file</button>
    </>
  );
};

export default App;

"use client";

import { useState } from "react";
import { Player } from "@remotion/player";
import { Main } from "../../remotion/MyComp/Main";
import { codeBlocks as initialCodeBlocks } from "../../remotion/MyComp/CodeDataForTest";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [codeBlocks, setCodeBlocks] = useState(initialCodeBlocks);
  const [editedCodeBlocks, setEditedCodeBlocks] = useState(
    JSON.stringify(initialCodeBlocks, null, 2)
  );
  const [aspectRatio, setAspectRatio] = useState("16 / 9");
  const [fontSize, setFontSize] = useState(16); // Add fontSize state

  const handleCodeBlocksChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setEditedCodeBlocks(e.target.value);
  };

  const handleUpdateCodeBlocks = () => {
    try {
      const parsedCodeBlocks = JSON.parse(editedCodeBlocks);
      setCodeBlocks(parsedCodeBlocks);
    } catch (error) {
      if (error instanceof SyntaxError) alert("Invalid JSON format");
      else alert(`An error occurred, ${error}`);
    }
  };

  const handleAspectRatioChange = (ratio: string) => {
    setAspectRatio(ratio);
  };

  const handleFontSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFontSize(Number(e.target.value));
  };

  return (
    <div className="min-h-screen text-black bg-gray-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8">Code Video Generator</h1>
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <Player
          component={Main}
          inputProps={{ codeBlocks, fontSize }}
          durationInFrames={codeBlocks.length * 60}
          fps={30}
          compositionWidth={aspectRatio === "16 / 9" ? 1920 : 1080}
          compositionHeight={aspectRatio === "16 / 9" ? 1080 : 1920}
          style={{
            width: "100%",
            aspectRatio: aspectRatio,
          }}
          controls
          autoPlay
          loop
        />
      </div>
      <div className="flex space-x-4 mb-8">
        <button
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            aspectRatio === "16 / 9"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-black"
          }`}
          onClick={() => handleAspectRatioChange("16 / 9")}
        >
          16:9
        </button>
        <button
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            aspectRatio === "9 / 16"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-black"
          }`}
          onClick={() => handleAspectRatioChange("9 / 16")}
        >
          9:16
        </button>
      </div>
      <div className="flex space-x-4 mb-8">
        <label className="flex items-center space-x-2">
          <span>Font Size:</span>
          <input
            type="number"
            value={fontSize}
            onChange={handleFontSizeChange}
            className="px-2 py-1 border border-gray-300 rounded-lg"
          />
        </label>
      </div>
      <button
        className="mb-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? "Pause" : "Play"}
      </button>
      <textarea
        className="w-full max-w-4xl h-64 p-4 border border-gray-300 rounded-lg mb-4"
        value={editedCodeBlocks}
        onChange={handleCodeBlocksChange}
      />
      <button
        className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
        onClick={handleUpdateCodeBlocks}
      >
        Update Code Blocks
      </button>
    </div>
  );
}

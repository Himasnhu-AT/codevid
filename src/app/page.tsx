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

  return (
    <div className="min-h-screen text-black bg-gray-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8">Code Video Generator</h1>
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <Player
          component={Main}
          inputProps={{ codeBlocks }}
          durationInFrames={codeBlocks.length * 60}
          fps={30}
          compositionWidth={1920}
          compositionHeight={1080}
          style={{
            width: "100%",
            aspectRatio: "16 / 9",
          }}
          controls
          autoPlay
          loop
        />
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

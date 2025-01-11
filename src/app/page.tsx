"use client";

import { useState } from "react";
import { Player } from "@remotion/player";
import { CodeBlocksVideo } from "../../remotion/Root";

const codeBlocks = [
  `function greet(name) {
  return "Hello, " + name + "!";
}`,
  `const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);`,
  `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(this.name + ' makes a sound.');
  }
}`,
];

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8">Code Video Generator</h1>
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden">
        <Player
          component={CodeBlocksVideo}
          inputProps={{ codeBlocks }}
          durationInFrames={codeBlocks.length * 150}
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
        className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
}

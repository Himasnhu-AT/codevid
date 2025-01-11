import { interpolate } from "remotion";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

interface CodeEditorProps {
  frame: number;
  codeBlocks: {
    title: string;
    code: { x: number; y: number; text: string; isNew: boolean }[];
  }[];
  fontSize: number; // Add fontSize prop
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  frame,
  codeBlocks,
  fontSize, // Destructure fontSize prop
}) => {
  const enhancedCodeBlocks = codeBlocks.map((block, index) => ({
    ...block,
    timing: index * 60, // Each step takes 60 frames
    fadeInDuration: 20,
    typingDuration: 30,
  }));

  const currentBlockIndex = Math.floor(frame / 60);
  const currentBlock = enhancedCodeBlocks[currentBlockIndex];

  if (!currentBlock) return null;

  const typingProgress = interpolate(
    frame % 60,
    [
      currentBlock.fadeInDuration,
      currentBlock.fadeInDuration + currentBlock.typingDuration,
    ],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const codeLines: string[] = [];

  // Process each block step by step
  enhancedCodeBlocks.forEach((block, blockIndex) => {
    block.code.forEach((line) => {
      const existingLine = codeLines[line.y] || "";

      if (blockIndex < currentBlockIndex) {
        // Fully render lines from previous blocks
        codeLines[line.y] = mergeText(existingLine, line.text, line.x);
      } else if (blockIndex === currentBlockIndex && line.isNew) {
        // Animate the "new" lines for the current block
        const visibleText = line.text.slice(
          0,
          Math.floor(line.text.length * typingProgress)
        );
        codeLines[line.y] = mergeText(existingLine, visibleText, line.x);
      } else {
        // Retain lines that haven't been processed
        codeLines[line.y] = existingLine;
      }
    });
  });

  const codeString = codeLines.join("\n");

  return (
    <div
      style={{
        backgroundColor: atomOneDark.hljs.background as string,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="bg-[#363636] p-2 flex items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <div
          style={{ color: "#9e9e9e", fontSize: `${fontSize}px` }}
          className="absolute left-1/2 transform -translate-x-1/2"
        >
          {currentBlock.title}
        </div>
      </div>
      <div
        style={{
          padding: "1rem",
          fontFamily: "monospace",
          color: "#e0e0e0",
          flex: 1,
          overflow: "auto",
          fontSize: `${fontSize}px`, // Apply fontSize
        }}
      >
        <SyntaxHighlighter
          language="javascript"
          style={atomOneDark}
          showLineNumbers
        >
          {codeString}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

// Helper function to merge text at a specific position
function mergeText(
  existing: string,
  newText: string,
  position: number
): string {
  // Ensure the existing line is padded to the position
  const paddedExisting = existing.padEnd(position, " ");
  // Insert the new text at the specified position
  return (
    paddedExisting.slice(0, position) +
    newText +
    paddedExisting.slice(
      Math.max(position + newText.length, paddedExisting.length)
    )
  );
}

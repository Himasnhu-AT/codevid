import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Composition, continueRender, delayRender } from "remotion";
import { CodeBlock } from "./MyComp/codeBlock";

interface CodeBlocksVideoProps {
  codeBlocks: string[];
}

export const CodeBlocksVideo: React.FC<CodeBlocksVideoProps> = ({
  codeBlocks,
}) => {
  const [handle] = useState(() => delayRender());

  useEffect(() => {
    continueRender(handle);
  }, [handle]);

  return (
    <Composition
      id="CodeBlocksVideo"
      component={CodeBlocksVideoInner}
      durationInFrames={codeBlocks.length * 150}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ codeBlocks }}
    />
  );
};

const CodeBlocksVideoInner: React.FC<{ codeBlocks: string[] }> = ({
  codeBlocks,
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-gray-900 text-white p-8">
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {codeBlocks.map((code, index) => (
          <CodeBlock key={index} code={code} index={index} />
        ))}
      </motion.div>
    </div>
  );
};

import { useEffect, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  useCurrentFrame,
} from "remotion";
import { CodeEditor } from "./CodeEditor";
import { codeBlocks } from "./CodeDataForTest";

export const Main: React.FC<{
  codeBlocks: typeof codeBlocks;
  fontSize: number;
}> = ({ codeBlocks, fontSize }) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender());

  useEffect(() => {
    setTimeout(() => {
      continueRender(handle);
    }, 100);
  }, [handle]);

  return (
    <AbsoluteFill className="bg-gradient-to-br from-[#ff7e5f] via-[#feb47b] to-[#86a8e7] flex flex-col flex-1 justify-center items-center">
      <div className="w-[95%] h-[95%] bg-[#262626] rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
        <CodeEditor frame={frame} codeBlocks={codeBlocks} fontSize={fontSize} />
      </div>
    </AbsoluteFill>
  );
};

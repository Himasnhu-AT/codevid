import React from "react";
import { CodeBlocksVideo } from "./Root";

const codeBlocks = [
  `const a = 1;`,
  `const b = 2;`,
  `const sum = a + b;`,
  `console.log(sum);`,
];

export const Wrapper: React.FC = () => {
  return <CodeBlocksVideo codeBlocks={codeBlocks} />;
};

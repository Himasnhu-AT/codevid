import { motion } from "framer-motion";
import { useCurrentFrame } from "remotion";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/cjs/styles/hljs";

interface CodeBlockProps {
  code: string;
  index: number;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, index }) => {
  const frame = useCurrentFrame();
  const isVisible = frame >= index * 150;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8"
    >
      <SyntaxHighlighter
        language="javascript"
        style={atomOneDark}
        customStyle={{
          padding: "20px",
          borderRadius: "8px",
          fontSize: "18px",
          lineHeight: "1.5",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </motion.div>
  );
};

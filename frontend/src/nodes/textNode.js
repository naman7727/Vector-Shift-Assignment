import { useState, useEffect, useRef } from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

const VARIABLE_REGEX = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // 🔹 Auto resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [text]);

  // 🔹 Parse {{variables}}
  useEffect(() => {
    const matches = [...text.matchAll(VARIABLE_REGEX)];
    const uniqueVars = [...new Set(matches.map((m) => m[1]))];
    setVariables(uniqueVars);
  }, [text]);

  // 🔹 Create dynamic handles
  const variableHandles = variables.map((variable, index) => ({
    type: "target",
    position: Position.Left,
    id: `${id}-${variable}`,
    style: {
      top: `${((index + 1) * 100) / (variables.length + 1)}%`,
    },
  }));

  return (
    <BaseNode
      title="Text"
      handles={[
        ...variableHandles,
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <textarea
        ref={textareaRef}
        value={text}
        placeholder="Type text with {{variables}}"
        onChange={(e) => setText(e.target.value)}
        style={{
          resize: "none",
          width: "100%",
          minHeight: "40px",
        }}
      />
    </BaseNode>
  );
};

export default TextNode;

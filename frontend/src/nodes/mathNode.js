import React from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

const MathNode = () => {
  return (
    <BaseNode
      title="Math"
      handles={[
        { type: "target", position: Position.Left, id: "a" },
        { type: "target", position: Position.Left, id: "b" },
        { type: "source", position: Position.Right, id: "result" }
      ]}
    >
      <div>Math Operation</div>
    </BaseNode>
  );
};

export default MathNode;

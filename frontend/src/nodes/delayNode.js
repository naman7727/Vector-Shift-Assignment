import React from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

const DelayNode = () => {
  return (
    <BaseNode
      title="Delay"
      handles={[
        { type: "target", position: Position.Left, id: "input" },
        { type: "source", position: Position.Right, id: "output" }
      ]}
    >
      <div>Delay Node</div>
    </BaseNode>
  );
};

export default DelayNode;

import React from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

const LogNode = () => {
  return (
    <BaseNode
      title="Log"
      handles={[
        { type: "target", position: Position.Left, id: "input" }
      ]}
    >
      <div>Log Output</div>
    </BaseNode>
  );
};

export default LogNode;
 
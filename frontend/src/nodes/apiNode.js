import React from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

const ApiNode = () => {
  return (
    <BaseNode
      title="API"
      handles={[
        { type: "target", position: Position.Left, id: "input" },
        { type: "source", position: Position.Right, id: "response" }
      ]}
    >
      <div>API Call</div>
    </BaseNode>
  );
};

export default ApiNode;

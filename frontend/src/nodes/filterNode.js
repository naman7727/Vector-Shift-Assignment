import React from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

const FilterNode = () => {
  return (
    <BaseNode
      title="Filter"
      handles={[
        { type: "target", position: Position.Left, id: "data" },
        { type: "source", position: Position.Right, id: "filtered" }
      ]}
    >
      <div>Filter Data</div>
    </BaseNode>
  );
};

export default FilterNode;

import React from "react";
import { Handle } from "reactflow";
import "../styles/nodes.css";

const BaseNode = ({ title, handles = [], children }) => {
  return (
    <div className="base-node">
      <div className="base-node-title">
        {title}
      </div>

      <div className="base-node-content">
        {children}
      </div>

      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}
    </div>
  );
};

export default BaseNode;

// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { submitPipeline } from "./submit";

// Existing nodes
import InputNode from './nodes/inputNode';
import LLMNode from './nodes/llmNode';
import OutputNode from './nodes/outputNode';
import TextNode from './nodes/textNode';


// New nodes (Part 1 – Step 5)
import MathNode from './nodes/mathNode';
import ApiNode from './nodes/apiNode';
import DelayNode from './nodes/delayNode';
import FilterNode from './nodes/filterNode';
import LogNode from './nodes/logNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

// 🔹 REGISTER ALL NODE TYPES HERE
const nodeTypes = {
  // existing
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,

  // new (dataset / step 5)
  math: MathNode,
  api: ApiNode,
  delay: DelayNode,
  filter: FilterNode,
  log: LogNode,
};

// const selector = (state) => ({
//   nodes: state.nodes,
//   edges: state.edges,
//   getNodeID: state.getNodeID,
//   addNode: state.addNode,
//   onNodesChange: state.onNodesChange,
//   onEdgesChange: state.onEdgesChange,
//   onConnect: state.onConnect,
// });

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

const {
  nodes,
  edges,
  getNodeID,
  addNode,
  onNodesChange,
  onEdgesChange,
  onConnect,
} = useStore((state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
}));



  // Initial node data
  const getInitNodeData = (nodeID, type) => {
    return {
      id: nodeID,
      nodeType: type,
    };
  };

  // Handle drop from toolbar
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();

      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(
          event.dataTransfer.getData('application/reactflow')
        );

        const type = appData?.nodeType;

        // safety check
        if (!type) return;

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);

        const newNode = {
          id: nodeID,
          type, // must match key in nodeTypes
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div
      ref={reactFlowWrapper}
      style={{ width: '100vw', height: '70vh' }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
      >
       <Background color="#e5e7eb" gap={gridSize} />

        <Controls />
        <MiniMap />
      </ReactFlow>
      <button
  style={{color: "white", backgroundColor: "#111827", padding: "10px", border: "none", borderRadius: "5px", cursor: "pointer" }}
  onClick={() => submitPipeline(nodes, edges)}
>
  Submit
</button>

    </div>
  );
};

import "./styles/toolbar.css";

const PipelineToolbar = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType })
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="toolbar">
      <div
        className="toolbar-button"
        draggable
        onDragStart={(e) => onDragStart(e, "customInput")}
      >
        Input
      </div>

      <div
        className="toolbar-button"
        draggable
        onDragStart={(e) => onDragStart(e, "llm")}
      >
        LLM
      </div>

      <div
        className="toolbar-button"
        draggable
        onDragStart={(e) => onDragStart(e, "customOutput")}
      >
        Output
      </div>

      <div
        className="toolbar-button"
        draggable
        onDragStart={(e) => onDragStart(e, "text")}
      >
        Text
      </div>
    </div>
  );
};

export default PipelineToolbar;

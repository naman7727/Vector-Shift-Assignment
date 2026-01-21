export const submitPipeline = async (nodes, edges) => {
  try {
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nodes, edges }),
    });

    const text = await response.text();
    console.log("Backend response:", text);

    if (!response.ok) {
      throw new Error(text);
    }

    const result = JSON.parse(text);

    alert(
      `Pipeline Summary:\n\n` +
      `Nodes: ${result.num_nodes}\n` +
      `Edges: ${result.num_edges}\n` +
      `Is DAG: ${result.is_dag ? "Yes" : "No"}`
    );
  } catch (error) {
    console.error("Submit failed:", error);
    alert("Error submitting pipeline (check console)");
  }
};

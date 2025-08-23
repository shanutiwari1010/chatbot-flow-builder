import { NodeType } from "@/interfaces/main";

export const handleNodeClick = (
  nodeType: NodeType,
  createNode: (type: NodeType, position: { x: number; y: number }) => void
) => {
  
    createNode(nodeType, { x: 50, y: 50 });
  
};

export const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
  const preview = document.getElementById(`drag-preview-${nodeType}`);
  if (preview) {
    event.dataTransfer.setDragImage(preview, 0, 0);
  }
  event.dataTransfer.setData("application/reactflow", nodeType);
  event.dataTransfer.effectAllowed = "move";
}; 
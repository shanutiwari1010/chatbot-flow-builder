import { useCallback } from "react";
import { Node as FlowNode } from "reactflow";
import { useFlowEditor } from "@/stores/use-flow-editor-store";
import { generateUniqueNodeId } from "@/utils/helper";
import { NodeType } from "@/interfaces/main";
import { CustomNodeData, EndCallNodeData, textNodeData } from "@/types/flow";

export const useCreateNode = () => {
  const { addNode } = useFlowEditor();

  const createNode = useCallback(
    (type: NodeType, position: { x: number; y: number } = { x: 50, y: 50 }) => {
      const newNode: FlowNode<CustomNodeData> = {
        id: generateUniqueNodeId(),
        type,
        position,
        data: { title: "", transitions: [] },
      };

      let initialData: CustomNodeData = { title: "", transitions: [] };

      switch (type) {
        case "textNode":
          initialData = { title: "Message", message: "", transitions: [] } as textNodeData;
          break;
        case "endCallNode":
          initialData = {
            title: "End Call",
            transitions: [],
          } as EndCallNodeData;
          break;
        default:
          initialData = { title: "", transitions: [] };
          break;
      }

      newNode.data = initialData;
      addNode(newNode);

      return newNode;
    },
    [addNode]
  );

  return { createNode };
};

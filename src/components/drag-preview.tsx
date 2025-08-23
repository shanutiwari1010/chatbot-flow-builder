import React from "react";
import { EndCallNode } from "@/components/canvas/nodes";
import { NodeType } from "@/interfaces/main";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nodeComponentMap: Record<NodeType, React.ComponentType<any>> = {
  textNode: () => null,
  endCallNode: EndCallNode,
  beginNode: () => null,
};

const nodeDataMap: Record<NodeType, Record<string, unknown>> = {
  endCallNode: { data: { title: "End Call" } },
  textNode: { data: { title: "Message" } },
  beginNode: {},
};

export const DragPreview: React.FC = () => {
  return (
    <div style={{ position: "absolute", top: -1000, left: -1000 }}>
      {Object.entries(nodeComponentMap).map(([nodeType, NodeComponent]) => {
        if (nodeType === "beginNode") return null;

        const props = nodeDataMap[nodeType as NodeType];

        return (
          <div key={nodeType} id={`drag-preview-${nodeType}`}>
            <NodeComponent {...props} />
          </div>
        );
      })}
    </div>
  );
};

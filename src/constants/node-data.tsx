import { NodeType } from "../interfaces/main";
import { Square, Play, MessageCircleMore } from "lucide-react";

export const NodeBackgroundColors: Record<NodeType, string> = {
  textNode: "bg-purple-50",
  endCallNode: "bg-sky-50",
  beginNode: "bg-green-50",
};

export const NodeBorderColors: Record<NodeType, string> = {
  textNode: "border-purple-300",
  endCallNode: "border-sky-300",
  beginNode: "border-green-300",
};

export const NodeTextColors: Record<NodeType, string> = {
  textNode: "text-purple-500",
  endCallNode: "text-sky-500",
  beginNode: "text-green-500",
};

export const NodeIcons = (nodeType: NodeType, size: number = 4) => {
  switch (nodeType) {
    case "textNode":
      return (
        <MessageCircleMore
          className={`size-${size} ${NodeTextColors["textNode"]}`}
        />
      );

    case "endCallNode":
      return (
        <Square className={`size-${size} ${NodeTextColors["endCallNode"]}`} />
      );
    case "beginNode":
      return <Play className={`size-${size} ${NodeTextColors["beginNode"]}`} />;
  }
  return <></>;
};

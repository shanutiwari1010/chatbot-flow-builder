import { NodeType } from "@/interfaces/main";
import { NodeIcons } from "@/constants/node-data";

export const SidebarComponentData = [
  
  {
    nodeType: "textNode" as NodeType,
    prompt: "New message",
    children: NodeIcons("textNode", 4),
    name: "Message",
  },
  {
    nodeType: "endCallNode" as NodeType,
    prompt: "End call",
    children: NodeIcons("endCallNode", 4),
    name: "End Chat",
  },

];

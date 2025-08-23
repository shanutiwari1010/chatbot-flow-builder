// modules/types/flow.ts

import { Node, Edge } from "reactflow";

export interface TransitionType {
  type: "EQUATION" | "PROMPT";
  content: string;
}

export interface textNodeData {
  title: string;
  message: string;
  transitions: TransitionType[];
}

export interface EndCallNodeData {
  title: string;
  transitions: TransitionType[];
}

export interface BeginNodeData {
  title: string;
}

export interface CustomEdgeData {
  condition?: string;
}

export type CustomNodeData =
  | textNodeData
  | EndCallNodeData
  | BeginNodeData;

export interface CustomFlowNodes extends Node {
  data: CustomNodeData;
}

export type CustomFlowEdges = Edge<CustomEdgeData>;

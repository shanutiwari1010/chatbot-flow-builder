"use client";

import { useState, useEffect, useCallback } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SaveButton } from "./save-button";
import type { Node } from "reactflow";
import { useFlowStore } from "@/stores/use-flow-store";

interface SettingsPanelProps {
  selectedNode: Node;
  onUpdateNode: (nodeId: string, newData: Record<string, unknown>) => void;
  onBack: () => void;
}

export function NodeSettingsPanel({
  selectedNode,
  onUpdateNode,
  onBack,
}: SettingsPanelProps) {
  const [text, setText] = useState(selectedNode.data.text || "");
  const { nodes, edges } = useFlowStore();

  // Update local state when selected node changes
  useEffect(() => {
    setText(selectedNode.data.text || "");
  }, [selectedNode]);

  // Handle text change and update node
  const handleTextChange = (newText: string) => {
    setText(newText);
    onUpdateNode(selectedNode.id, { text: newText });
  };

  // Validate flow for saving
  const validateFlow = useCallback(() => {
    if (nodes.length <= 1) return { isValid: true, error: null };

    // Check for nodes with empty target handles (disconnected nodes)
    const connectedTargets = new Set(edges.map((edge) => edge.target));
    const disconnectedNodes = nodes.filter(
      (node) => !connectedTargets.has(node.id)
    );

    // Allow one node to be disconnected (starting node), but not more
    if (disconnectedNodes.length > 1) {
      return {
        isValid: false,
        error: "Cannot save Flow: More than one node has empty target handles",
      };
    }

    return { isValid: true, error: null };
  }, [nodes, edges]);

  return (
    <div className="p-6 max-w-96 h-full">
      
      {/* Header with back button */}
      <div className="flex items-center gap-3 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="p-1 hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h2 className="text-lg font-semibold">Message</h2>
      </div>

      {/* Settings form - extensible for different node types */}
      <div className="space-y-4">
        {selectedNode.type === "textNode" && (
          <div>
            <Label
              htmlFor="message-text"
              className="text-sm font-medium text-gray-700"
            >
              Text
            </Label>
            <Textarea
              id="message-text"
              value={text}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Enter your message here..."
              className="mt-1 min-h-[100px] resize-none"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 mt-6">
        <SaveButton
          onSave={() => {
            const validation = validateFlow();
            if (validation.isValid) {
              console.log("Flow saved successfully!", { nodes, edges });
              alert("Flow saved successfully!");
            } else {
              alert(validation.error);
            }
          }}
          validation={validateFlow()}
        />
      </div>
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-700">
          Configure the settings for your selected node. Changes are saved
          automatically.
        </p>
      </div>
    </div>
  );
}

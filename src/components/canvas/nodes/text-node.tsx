"use client"
import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { NodesWrapper } from './nodes-wrapper/nodes-wrapper';
import { useFlowStore } from '@/stores/use-flow-store';

interface TextNodeData {
  title?: string;
  text: string;
}

const TextNode = ({ id, data }: NodeProps<TextNodeData>) => {
  const updateNodeData = useFlowStore((state) => state.updateNodeData);

  const handleTitleChange = (title: string) => {
    updateNodeData(id, { title });
  };

  return (
    <div className="relative">
      <Handle 
        type="target" 
        position={Position.Top} 
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: 'transparent',
          border: '1px solid #6b7280',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      />
      <NodesWrapper 
        nodeId={id} 
        nodeType="textNode" 
        title={data?.title || 'Send Message'} 
        handleTitleChange={handleTitleChange}
      >
        <div className="p-3">
          <p className="text-sm text-gray-700 break-words">
            {data.text || "Enter your message..."}
          </p>
        </div>
      </NodesWrapper>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: 'transparent',
          border: '1px solid #6b7280',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      />
    </div>
  );
};

export default memo(TextNode);
'use client';

import React from 'react';
import { NodeProps } from 'reactflow';
import { MessageSquare } from 'lucide-react';
import BaseNode from './BaseNode';

export default function TextNode({ data, selected }: NodeProps) {
  return (
    <BaseNode
      data={data}
      selected={selected}
      color="blue"
      icon={<MessageSquare size={16} />}
    >
      <div className="text-sm text-gray-600">
        {data.content ? (
          <div className="bg-gray-50 p-2 rounded border">
            {data.content.length > 50 
              ? `${data.content.substring(0, 50)}...` 
              : data.content
            }
          </div>
        ) : (
          <div className="text-gray-400 italic">
            Click to add message content
          </div>
        )}
      </div>
    </BaseNode>
  );
}
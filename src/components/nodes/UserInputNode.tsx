'use client';

import React from 'react';
import { NodeProps } from 'reactflow';
import { User } from 'lucide-react';
import BaseNode from './BaseNode';

export default function UserInputNode({ data, selected }: NodeProps) {
  return (
    <BaseNode
      data={data}
      selected={selected}
      color="orange"
      icon={<User size={16} />}
    >
      <div className="text-sm text-gray-600 space-y-2">
        {data.content ? (
          <div className="bg-gray-50 p-2 rounded border">
            {data.content.length > 50 
              ? `${data.content.substring(0, 50)}...` 
              : data.content
            }
          </div>
        ) : (
          <div className="text-gray-400 italic">
            Click to add input prompt
          </div>
        )}
        
        {data.variableName && (
          <div className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded">
            Variable: {data.variableName}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
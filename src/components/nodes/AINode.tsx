'use client';

import React from 'react';
import { NodeProps } from 'reactflow';
import { Bot } from 'lucide-react';
import BaseNode from './BaseNode';

export default function AINode({ data, selected }: NodeProps) {
  return (
    <BaseNode
      data={data}
      selected={selected}
      color="indigo"
      icon={<Bot size={16} />}
    >
      <div className="text-sm text-gray-600 space-y-2">
        {data.systemMessage ? (
          <div className="bg-gray-50 p-2 rounded border">
            {data.systemMessage.length > 50 
              ? `${data.systemMessage.substring(0, 50)}...` 
              : data.systemMessage
            }
          </div>
        ) : (
          <div className="text-gray-400 italic">
            Click to configure AI settings
          </div>
        )}
        
        <div className="flex space-x-2">
          {data.model && (
            <div className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
              {data.model}
            </div>
          )}
          {data.temperature !== undefined && (
            <div className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
              T: {data.temperature}
            </div>
          )}
        </div>
      </div>
    </BaseNode>
  );
}
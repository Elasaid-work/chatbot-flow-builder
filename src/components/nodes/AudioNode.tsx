'use client';

import React from 'react';
import { NodeProps } from 'reactflow';
import { Mic } from 'lucide-react';
import BaseNode from './BaseNode';

export default function AudioNode({ data, selected }: NodeProps) {
  return (
    <BaseNode
      data={data}
      selected={selected}
      color="green"
      icon={<Mic size={16} />}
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
            Click to add audio content
          </div>
        )}
        
        {data.voice && (
          <div className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
            Voice: {data.voice}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
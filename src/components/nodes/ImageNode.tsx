'use client';

import React from 'react';
import { NodeProps } from 'reactflow';
import { Image } from 'lucide-react';
import BaseNode from './BaseNode';

export default function ImageNode({ data, selected }: NodeProps) {
  return (
    <BaseNode
      data={data}
      selected={selected}
      color="purple"
      icon={<Image size={16} />}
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
            Click to add image description
          </div>
        )}
        
        {data.size && (
          <div className="text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded">
            Size: {data.size}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
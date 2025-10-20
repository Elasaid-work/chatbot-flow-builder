'use client';

import React from 'react';
import { NodeProps } from 'reactflow';
import { Play } from 'lucide-react';
import BaseNode from './BaseNode';

export default function StartNode({ data, selected }: NodeProps) {
  return (
    <BaseNode
      data={data}
      selected={selected}
      color="gray"
      icon={<Play size={16} />}
      showTargetHandle={false}
    >
      <div className="text-sm text-gray-600">
        <div className="text-center py-2">
          <div className="text-gray-500 font-medium">
            Flow Starting Point
          </div>
          <div className="text-xs text-gray-400 mt-1">
            Connect to begin your chatbot flow
          </div>
        </div>
      </div>
    </BaseNode>
  );
}
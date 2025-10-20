'use client';

import React from 'react';
import { NodeProps, Handle, Position } from 'reactflow';
import { GitBranch } from 'lucide-react';
import BaseNode from './BaseNode';

export default function ConditionNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`relative bg-white rounded-lg shadow-md border-2 transition-all ${
        selected ? 'border-yellow-500 shadow-lg' : 'border-gray-200 hover:border-gray-300'
      }`}
      style={{ minWidth: '200px' }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-gray-400 !border-2 !border-white"
      />

      <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-t-lg border-b border-yellow-100">
        <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
          <GitBranch size={16} />
        </div>
        <div className="flex-1">
          <div className="font-medium text-gray-900 text-sm">
            {data.label || 'Condition'}
          </div>
        </div>
      </div>

      <div className="p-3">
        <div className="text-sm text-gray-600">
          {data.condition ? (
            <div className="bg-gray-50 p-2 rounded border">
              {data.condition.length > 50 
                ? `${data.condition.substring(0, 50)}...` 
                : data.condition
              }
            </div>
          ) : (
            <div className="text-gray-400 italic">
              Click to add condition logic
            </div>
          )}
        </div>
      </div>

      {/* Multiple output handles for different conditions */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="true"
        className="w-3 h-3 !bg-green-500 !border-2 !border-white"
        style={{ left: '30%' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="false"
        className="w-3 h-3 !bg-red-500 !border-2 !border-white"
        style={{ left: '70%' }}
      />
      
      {/* Labels for the handles */}
      <div className="absolute -bottom-6 left-0 right-0 flex justify-between px-4">
        <span className="text-xs text-green-600 font-medium">True</span>
        <span className="text-xs text-red-600 font-medium">False</span>
      </div>
    </div>
  );
}
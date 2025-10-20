'use client';

import React from 'react';
import { Handle, Position } from 'reactflow';

interface BaseNodeProps {
  data: any;
  selected?: boolean;
  children: React.ReactNode;
  color: string;
  icon: React.ReactNode;
  showTargetHandle?: boolean;
  showSourceHandle?: boolean;
}

export default function BaseNode({
  data,
  selected,
  children,
  color,
  icon,
  showTargetHandle = true,
  showSourceHandle = true,
}: BaseNodeProps) {
  return (
    <div
      className={`relative bg-white rounded-lg shadow-md border-2 transition-all ${
        selected ? `border-${color}-500 shadow-lg` : 'border-gray-200 hover:border-gray-300'
      }`}
      style={{ minWidth: '200px' }}
    >
      {showTargetHandle && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 !bg-gray-400 !border-2 !border-white"
        />
      )}

      <div className={`flex items-center space-x-3 p-3 bg-${color}-50 rounded-t-lg border-b border-${color}-100`}>
        <div className={`p-2 bg-${color}-100 rounded-lg text-${color}-600`}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="font-medium text-gray-900 text-sm">
            {data.label || 'Untitled Node'}
          </div>
        </div>
      </div>

      <div className="p-3">
        {children}
      </div>

      {showSourceHandle && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 !bg-gray-400 !border-2 !border-white"
        />
      )}
    </div>
  );
}
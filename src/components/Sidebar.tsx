'use client';

import React from 'react';
import { 
  MessageSquare, 
  Mic, 
  Image, 
  User, 
  Bot, 
  GitBranch,
  Play
} from 'lucide-react';

interface SidebarProps {
  onAddNode: (type: string) => void;
}

const nodeTypes = [
  {
    type: 'textNode',
    label: 'Text Message',
    icon: MessageSquare,
    description: 'Send a text message to the user',
    color: 'bg-blue-100 text-blue-600 border-blue-200'
  },
  {
    type: 'audioNode',
    label: 'Audio Message',
    icon: Mic,
    description: 'Send an audio message to the user',
    color: 'bg-green-100 text-green-600 border-green-200'
  },
  {
    type: 'imageNode',
    label: 'Image Message',
    icon: Image,
    description: 'Send an image to the user',
    color: 'bg-purple-100 text-purple-600 border-purple-200'
  },
  {
    type: 'userInputNode',
    label: 'User Input',
    icon: User,
    description: 'Collect input from the user',
    color: 'bg-orange-100 text-orange-600 border-orange-200'
  },
  {
    type: 'aiNode',
    label: 'AI Response',
    icon: Bot,
    description: 'Generate AI response using OpenAI',
    color: 'bg-indigo-100 text-indigo-600 border-indigo-200'
  },
  {
    type: 'conditionNode',
    label: 'Condition',
    icon: GitBranch,
    description: 'Branch flow based on conditions',
    color: 'bg-yellow-100 text-yellow-600 border-yellow-200'
  },
  {
    type: 'startNode',
    label: 'Start',
    icon: Play,
    description: 'Starting point of the flow',
    color: 'bg-gray-100 text-gray-600 border-gray-200'
  }
];

export default function Sidebar({ onAddNode }: SidebarProps) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Chatbot Flow Builder
        </h2>
        <p className="text-sm text-gray-600">
          Drag and drop components to build your chatbot flow
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wide">
          Components
        </h3>
        
        {nodeTypes.map((nodeType) => {
          const IconComponent = nodeType.icon;
          return (
            <div
              key={nodeType.type}
              className={`p-3 rounded-lg border-2 border-dashed cursor-pointer transition-all hover:shadow-md ${nodeType.color}`}
              onClick={() => onAddNode(nodeType.type)}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('application/reactflow', nodeType.type);
                e.dataTransfer.effectAllowed = 'move';
              }}
            >
              <div className="flex items-center space-x-3">
                <IconComponent size={20} />
                <div className="flex-1">
                  <div className="font-medium text-sm">{nodeType.label}</div>
                  <div className="text-xs opacity-75 mt-1">
                    {nodeType.description}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-sm text-gray-900 mb-2">
          Quick Tips
        </h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Click on nodes to edit their properties</li>
          <li>• Connect nodes by dragging from handles</li>
          <li>• Use the preview mode to test your flow</li>
          <li>• Save your work regularly</li>
        </ul>
      </div>
    </div>
  );
}
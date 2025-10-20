'use client';

import React from 'react';
import { Node } from 'reactflow';
import { Settings, X } from 'lucide-react';

interface PropertiesPanelProps {
  selectedNode: Node | null;
  onUpdateNode: (nodeId: string, newData: any) => void;
}

export default function PropertiesPanel({ selectedNode, onUpdateNode }: PropertiesPanelProps) {
  if (!selectedNode) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-4">
        <div className="flex items-center space-x-2 mb-4">
          <Settings size={20} className="text-gray-500" />
          <h3 className="font-medium text-gray-900">Properties</h3>
        </div>
        <div className="text-center text-gray-500 mt-8">
          <Settings size={48} className="mx-auto mb-4 opacity-30" />
          <p>Select a node to edit its properties</p>
        </div>
      </div>
    );
  }

  const handleInputChange = (field: string, value: any) => {
    onUpdateNode(selectedNode.id, { [field]: value });
  };

  const renderNodeProperties = () => {
    switch (selectedNode.type) {
      case 'textNode':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message Content
              </label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                placeholder="Enter your message..."
                value={selectedNode.data.content || ''}
                onChange={(e) => handleInputChange('content', e.target.value)}
              />
            </div>
          </div>
        );

      case 'audioNode':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Audio Content
              </label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                rows={3}
                placeholder="Enter text to convert to audio..."
                value={selectedNode.data.content || ''}
                onChange={(e) => handleInputChange('content', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Voice Settings
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                value={selectedNode.data.voice || 'alloy'}
                onChange={(e) => handleInputChange('voice', e.target.value)}
              >
                <option value="alloy">Alloy</option>
                <option value="echo">Echo</option>
                <option value="fable">Fable</option>
                <option value="onyx">Onyx</option>
                <option value="nova">Nova</option>
                <option value="shimmer">Shimmer</option>
              </select>
            </div>
          </div>
        );

      case 'imageNode':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image Description
              </label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
                placeholder="Describe the image to generate..."
                value={selectedNode.data.content || ''}
                onChange={(e) => handleInputChange('content', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image Size
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                value={selectedNode.data.size || '1024x1024'}
                onChange={(e) => handleInputChange('size', e.target.value)}
              >
                <option value="256x256">256x256</option>
                <option value="512x512">512x512</option>
                <option value="1024x1024">1024x1024</option>
              </select>
            </div>
          </div>
        );

      case 'userInputNode':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Input Prompt
              </label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                rows={3}
                placeholder="What should the user be asked?"
                value={selectedNode.data.content || ''}
                onChange={(e) => handleInputChange('content', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Variable Name
              </label>
              <input
                type="text"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                placeholder="variable_name"
                value={selectedNode.data.variableName || ''}
                onChange={(e) => handleInputChange('variableName', e.target.value)}
              />
            </div>
          </div>
        );

      case 'aiNode':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                System Message
              </label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                rows={4}
                placeholder="Define the AI's role and behavior..."
                value={selectedNode.data.systemMessage || ''}
                onChange={(e) => handleInputChange('systemMessage', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Model
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                value={selectedNode.data.model || 'gpt-4o-mini'}
                onChange={(e) => handleInputChange('model', e.target.value)}
              >
                <option value="gpt-4o-mini">GPT-4o Mini</option>
                <option value="gpt-4o">GPT-4o</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Temperature: {selectedNode.data.temperature || 0.7}
              </label>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                className="w-full"
                value={selectedNode.data.temperature || 0.7}
                onChange={(e) => handleInputChange('temperature', parseFloat(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Focused</span>
                <span>Creative</span>
              </div>
            </div>
          </div>
        );

      case 'conditionNode':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Condition
              </label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                rows={3}
                placeholder="Define the condition logic..."
                value={selectedNode.data.condition || ''}
                onChange={(e) => handleInputChange('condition', e.target.value)}
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="text-gray-500">
            <p>No properties available for this node type.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Settings size={20} className="text-gray-500" />
          <h3 className="font-medium text-gray-900">Properties</h3>
        </div>
      </div>

      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm font-medium text-gray-900 mb-1">
          {selectedNode.data.label || selectedNode.type}
        </div>
        <div className="text-xs text-gray-500">
          ID: {selectedNode.id}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Node Label
          </label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={selectedNode.data.label || ''}
            onChange={(e) => handleInputChange('label', e.target.value)}
          />
        </div>

        {renderNodeProperties()}
      </div>
    </div>
  );
}
'use client';

import React from 'react';
import { 
  Play, 
  Save, 
  Download, 
  Upload, 
  Eye, 
  EyeOff,
  Undo,
  Redo,
  Trash2,
  FolderOpen
} from 'lucide-react';

interface ToolbarProps {
  onSave: () => void;
  onLoad?: () => void;
  onExport: () => void;
  onImport: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  onPreview: () => void;
  onTest: () => void;
  currentFlowName?: string | null;
}

export default function Toolbar({ 
  onSave, 
  onLoad, 
  onExport, 
  onImport, 
  onUndo, 
  onRedo, 
  onClear, 
  onPreview, 
  onTest,
  currentFlowName 
}: ToolbarProps) {
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CB</span>
          </div>
          <h1 className="text-xl font-semibold text-gray-900">
            Chatbot Flow Builder
          </h1>
          {currentFlowName && (
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                {currentFlowName}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {/* File Operations */}
        <div className="flex items-center space-x-1 border-r border-gray-200 pr-2">
          <button 
            onClick={onSave}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
            title="Save Flow"
          >
            <Save size={18} />
          </button>
          {onLoad && (
            <button 
              onClick={onLoad}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
              title="Load Flow"
            >
              <FolderOpen size={18} />
            </button>
          )}
          <button 
            onClick={onExport}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
            title="Export Flow"
          >
            <Download size={18} />
          </button>
          <button 
            onClick={onImport}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
            title="Import Flow"
          >
            <Upload size={18} />
          </button>
        </div>

        {/* Edit Operations */}
        <div className="flex items-center space-x-1 border-r border-gray-200 pr-2">
          <button 
            onClick={onUndo}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
            title="Undo"
          >
            <Undo size={18} />
          </button>
          <button 
            onClick={onRedo}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
            title="Redo"
          >
            <Redo size={18} />
          </button>
          <button 
            onClick={onClear}
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
            title="Clear All"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {/* Preview/Test */}
        <div className="flex items-center space-x-1">
          <button 
            onClick={onPreview}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
            title="Preview Mode"
          >
            <Eye size={18} />
          </button>
          <button 
            onClick={onTest}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" 
            title="Test Flow"
          >
            <Play size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
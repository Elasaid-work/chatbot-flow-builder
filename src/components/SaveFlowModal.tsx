'use client';

import React, { useState } from 'react';
import { Node, Edge } from 'reactflow';
import { X, Save, Loader2 } from 'lucide-react';
import { createFlow, updateFlow } from '@/lib/api';

interface SaveFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodes: Node[];
  edges: Edge[];
  existingFlowId?: string;
  existingFlowName?: string;
  onSaveSuccess: (flowId: string, flowName: string) => void;
}

export default function SaveFlowModal({
  isOpen,
  onClose,
  nodes,
  edges,
  existingFlowId,
  existingFlowName,
  onSaveSuccess,
}: SaveFlowModalProps) {
  const [flowName, setFlowName] = useState(existingFlowName || '');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    if (!flowName.trim()) {
      setError('Please enter a flow name');
      return;
    }

    setIsSaving(true);
    setError('');

    try {
      let savedFlow;
      if (existingFlowId) {
        // Update existing flow
        savedFlow = await updateFlow(existingFlowId, flowName.trim(), nodes, edges);
      } else {
        // Create new flow
        savedFlow = await createFlow(flowName.trim(), nodes, edges);
      }

      onSaveSuccess(savedFlow.id, savedFlow.name);
      onClose();
      setFlowName('');
    } catch (error) {
      console.error('Error saving flow:', error);
      setError('Failed to save flow. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    if (!isSaving) {
      onClose();
      setFlowName(existingFlowName || '');
      setError('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {existingFlowId ? 'Update Flow' : 'Save Flow'}
          </h2>
          <button
            onClick={handleClose}
            disabled={isSaving}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4">
            <label htmlFor="flowName" className="block text-sm font-medium text-gray-700 mb-2">
              Flow Name
            </label>
            <input
              id="flowName"
              type="text"
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              placeholder="Enter flow name..."
              disabled={isSaving}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              autoFocus
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-600">
              <p><strong>Nodes:</strong> {nodes.length}</p>
              <p><strong>Connections:</strong> {edges.length}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={handleClose}
            disabled={isSaving}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving || !flowName.trim()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isSaving ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save size={16} />
                <span>{existingFlowId ? 'Update' : 'Save'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
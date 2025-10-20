'use client';

import React, { useState, useEffect } from 'react';
import { X, FolderOpen, Loader2, Trash2, Calendar } from 'lucide-react';
import { getFlows, getFlow, deleteFlow, FlowSummary, Flow } from '@/lib/api';

interface LoadFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadFlow: (flow: Flow) => void;
}

export default function LoadFlowModal({ isOpen, onClose, onLoadFlow }: LoadFlowModalProps) {
  const [flows, setFlows] = useState<FlowSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingFlow, setIsLoadingFlow] = useState(false);
  const [error, setError] = useState('');
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadFlows();
    }
  }, [isOpen]);

  const loadFlows = async () => {
    setIsLoading(true);
    setError('');
    try {
      const flowList = await getFlows();
      setFlows(flowList);
    } catch (error) {
      console.error('Error loading flows:', error);
      setError('Failed to load flows. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadFlow = async (flowId: string) => {
    setIsLoadingFlow(true);
    setError('');
    try {
      const flow = await getFlow(flowId);
      onLoadFlow(flow);
      onClose();
    } catch (error) {
      console.error('Error loading flow:', error);
      setError('Failed to load flow. Please try again.');
    } finally {
      setIsLoadingFlow(false);
    }
  };

  const handleDeleteFlow = async (flowId: string, flowName: string) => {
    if (!confirm(`Are you sure you want to delete "${flowName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteFlow(flowId);
      setFlows(flows.filter(flow => flow.id !== flowId));
      if (selectedFlowId === flowId) {
        setSelectedFlowId(null);
      }
    } catch (error) {
      console.error('Error deleting flow:', error);
      setError('Failed to delete flow. Please try again.');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Load Flow</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {error && (
            <div className="m-6 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="flex items-center space-x-2 text-gray-600">
                <Loader2 size={20} className="animate-spin" />
                <span>Loading flows...</span>
              </div>
            </div>
          ) : flows.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <FolderOpen size={48} className="mb-4" />
              <p className="text-lg font-medium">No flows found</p>
              <p className="text-sm">Create your first flow to get started</p>
            </div>
          ) : (
            <div className="overflow-y-auto max-h-96">
              <div className="p-6 space-y-3">
                {flows.map((flow) => (
                  <div
                    key={flow.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedFlowId === flow.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedFlowId(flow.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{flow.name}</h3>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Calendar size={14} />
                            <span>Created: {formatDate(flow.createdAt)}</span>
                          </div>
                          {flow.updatedAt !== flow.createdAt && (
                            <div className="flex items-center space-x-1">
                              <Calendar size={14} />
                              <span>Updated: {formatDate(flow.updatedAt)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteFlow(flow.id, flow.name);
                          }}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete flow"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => selectedFlowId && handleLoadFlow(selectedFlowId)}
            disabled={!selectedFlowId || isLoadingFlow}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isLoadingFlow ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              <>
                <FolderOpen size={16} />
                <span>Load Flow</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
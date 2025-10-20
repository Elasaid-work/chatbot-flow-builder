'use client';

import React, { useState, useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';

import Sidebar from './Sidebar';
import PropertiesPanel from './PropertiesPanel';
import Toolbar from './Toolbar';
import PreviewMode from './PreviewMode';
import SaveFlowModal from './SaveFlowModal';
import LoadFlowModal from './LoadFlowModal';
import { NodeTypes } from './nodes';
import { Flow } from '@/lib/api';

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'startNode',
    position: { x: 250, y: 25 },
    data: { label: 'Start' },
  },
];

const initialEdges: Edge[] = [];

export default function Dashboard() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [currentFlowId, setCurrentFlowId] = useState<string | null>(null);
  const [currentFlowName, setCurrentFlowName] = useState<string | null>(null);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const updateNodeData = useCallback((nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
      )
    );
  }, [setNodes]);

  const getNodeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      textNode: 'Text Message',
      audioNode: 'Audio Message',
      imageNode: 'Image Message',
      userInputNode: 'User Input',
      aiNode: 'AI Response',
      conditionNode: 'Condition',
      startNode: 'Start',
    };
    return labels[type] || type;
  };

  const addNode = useCallback((type: string) => {
    const newNode: Node = {
      id: `${Date.now()}`,
      type,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: getNodeLabel(type) },
    };
    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance?.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: `${Date.now()}`,
        type,
        position,
        data: { label: getNodeLabel(type) },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const handleSaveFlow = () => {
    setIsSaveModalOpen(true);
  };

  const handleLoadFlow = () => {
    setIsLoadModalOpen(true);
  };

  const handleSaveSuccess = (flowId: string, flowName: string) => {
    setCurrentFlowId(flowId);
    setCurrentFlowName(flowName);
    setIsSaveModalOpen(false);
  };

  const handleLoadSuccess = (flow: Flow) => {
    setNodes(flow.nodes);
    setEdges(flow.edges);
    setCurrentFlowId(flow.id);
    setCurrentFlowName(flow.name);
    setSelectedNode(null);
    setIsLoadModalOpen(false);
  };

  const handleExportFlow = () => {
    const flowData = {
      name: currentFlowName || 'Untitled Flow',
      nodes,
      edges,
      createdAt: new Date().toISOString(),
    };
    
    const dataStr = JSON.stringify(flowData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${currentFlowName || 'flow'}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportFlow = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const flowData = JSON.parse(e.target?.result as string);
            if (flowData.nodes && flowData.edges) {
              setNodes(flowData.nodes);
              setEdges(flowData.edges);
              setCurrentFlowId(null);
              setCurrentFlowName(flowData.name || 'Imported Flow');
              setSelectedNode(null);
            } else {
              alert('Invalid flow file format');
            }
          } catch (error) {
            alert('Error reading flow file');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Toolbar */}
      <Toolbar 
        onSave={handleSaveFlow}
        onLoad={handleLoadFlow}
        onExport={handleExportFlow}
        onImport={handleImportFlow}
        onUndo={() => console.log('Undo')}
        onRedo={() => console.log('Redo')}
        onClear={() => {
          setNodes(initialNodes);
          setEdges(initialEdges);
          setSelectedNode(null);
          setCurrentFlowId(null);
          setCurrentFlowName(null);
        }}
        onPreview={() => setIsPreviewMode(true)}
        onTest={() => setIsPreviewMode(true)}
        currentFlowName={currentFlowName}
      />
      
      <div className="flex-1 flex">
        {/* Sidebar */}
        <Sidebar onAddNode={addNode} />
        
        {/* Main Canvas */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={NodeTypes}
            fitView
            className="bg-white"
          >
            <Controls />
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
          </ReactFlow>
        </div>
        
        {/* Properties Panel */}
        <PropertiesPanel 
          selectedNode={selectedNode}
          onUpdateNode={updateNodeData}
        />
      </div>

      {/* Preview Mode Modal */}
      <PreviewMode
        nodes={nodes}
        edges={edges}
        isOpen={isPreviewMode}
        onClose={() => setIsPreviewMode(false)}
      />

      {/* Save Flow Modal */}
      <SaveFlowModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        nodes={nodes}
        edges={edges}
        existingFlowId={currentFlowId || undefined}
        existingFlowName={currentFlowName || undefined}
        onSaveSuccess={handleSaveSuccess}
      />

      {/* Load Flow Modal */}
      <LoadFlowModal
        isOpen={isLoadModalOpen}
        onClose={() => setIsLoadModalOpen(false)}
        onLoadFlow={handleLoadSuccess}
      />
    </div>
  );
}
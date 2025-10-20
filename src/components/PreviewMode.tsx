'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Node, Edge } from 'reactflow';
import { Send, X, RotateCcw, User, Bot } from 'lucide-react';
import { FlowExecutor } from './FlowEngine';

interface PreviewModeProps {
  nodes: Node[];
  edges: Edge[];
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  type: 'user' | 'bot' | 'system';
  content: string;
  timestamp: Date;
}

export default function PreviewMode({ nodes, edges, isOpen, onClose }: PreviewModeProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isWaitingForInput, setIsWaitingForInput] = useState(false);
  const [currentInputPrompt, setCurrentInputPrompt] = useState('');
  const [variables, setVariables] = useState<{ [key: string]: any }>({});
  const [currentNodes, setCurrentNodes] = useState<Node[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const flowExecutor = new FlowExecutor(
    nodes,
    edges,
    variables,
    (key: string, value: any) => {
      setVariables(prev => ({ ...prev, [key]: value }));
    }
  );

  useEffect(() => {
    if (isOpen) {
      startFlow();
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addMessage = (type: 'user' | 'bot' | 'system', content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const startFlow = async () => {
    setMessages([]);
    setVariables({});
    setIsWaitingForInput(false);
    setCurrentInputPrompt('');
    
    addMessage('system', '🚀 Starting chatbot flow...');
    
    const startNode = flowExecutor.findStartNode();
    if (!startNode) {
      addMessage('system', '❌ No start node found. Please add a start node to your flow.');
      return;
    }

    setCurrentNodes([startNode]);
    await processNodes([startNode]);
  };

  const processNodes = async (nodesToProcess: Node[]) => {
    if (nodesToProcess.length === 0) {
      addMessage('system', '✅ Flow completed.');
      return;
    }

    setIsProcessing(true);

    for (const node of nodesToProcess) {
      try {
        const result = await flowExecutor.executeNode(node);
        
        if (result.output) {
          addMessage('bot', result.output);
        }

        if (result.shouldWaitForInput) {
          setIsWaitingForInput(true);
          setCurrentInputPrompt(result.inputPrompt || 'user_input');
          setCurrentNodes(result.nextNodes);
          setIsProcessing(false);
          return;
        }

        if (result.nextNodes.length > 0) {
          // Small delay to make the flow feel more natural
          await new Promise(resolve => setTimeout(resolve, 500));
          await processNodes(result.nextNodes);
        } else {
          addMessage('system', '✅ Flow completed.');
        }
      } catch (error) {
        addMessage('system', `❌ Error processing node: ${error}`);
        break;
      }
    }

    setIsProcessing(false);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !isWaitingForInput) return;

    addMessage('user', inputValue);
    
    // Store user input in variables
    flowExecutor.setVariable(currentInputPrompt, inputValue);
    
    setInputValue('');
    setIsWaitingForInput(false);
    setCurrentInputPrompt('');

    // Continue with next nodes
    await processNodes(currentNodes);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetFlow = () => {
    startFlow();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl h-3/4 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Preview Mode</h2>
              <p className="text-sm text-gray-500">Test your chatbot flow</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={resetFlow}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Reset Flow"
            >
              <RotateCcw size={18} />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-blue-500 text-white'
                    : message.type === 'system'
                    ? 'bg-gray-100 text-gray-600 text-sm'
                    : 'bg-gray-200 text-gray-800'
                }`}
              >
                <div className="flex items-start space-x-2">
                  {message.type === 'user' && <User size={16} className="mt-1 flex-shrink-0" />}
                  {message.type === 'bot' && <Bot size={16} className="mt-1 flex-shrink-0" />}
                  <div className="flex-1">
                    <p className="whitespace-pre-wrap">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Bot size={16} />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Variables Display */}
        {Object.keys(variables).length > 0 && (
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
            <div className="text-xs text-gray-600 mb-1">Variables:</div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(variables).map(([key, value]) => (
                <span
                  key={key}
                  className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                >
                  {key}: {String(value)}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={
                isWaitingForInput
                  ? `Enter ${currentInputPrompt}...`
                  : isProcessing
                  ? 'Processing...'
                  : 'Flow completed or waiting...'
              }
              disabled={!isWaitingForInput || isProcessing}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <button
              onClick={handleSendMessage}
              disabled={!isWaitingForInput || !inputValue.trim() || isProcessing}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
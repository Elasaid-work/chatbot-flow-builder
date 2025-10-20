'use client';

import React from 'react';
import { Node, Edge } from 'reactflow';

interface FlowEngineProps {
  nodes: Node[];
  edges: Edge[];
  variables: { [key: string]: any };
  onVariableUpdate: (key: string, value: any) => void;
}

export class FlowExecutor {
  private nodes: Node[];
  private edges: Edge[];
  private variables: { [key: string]: any };
  private onVariableUpdate: (key: string, value: any) => void;

  constructor(nodes: Node[], edges: Edge[], variables: { [key: string]: any }, onVariableUpdate: (key: string, value: any) => void) {
    this.nodes = nodes;
    this.edges = edges;
    this.variables = variables;
    this.onVariableUpdate = onVariableUpdate;
  }

  findStartNode(): Node | null {
    return this.nodes.find(node => node.type === 'startNode') || null;
  }

  getNextNodes(currentNodeId: string, condition?: string): Node[] {
    const outgoingEdges = this.edges.filter(edge => 
      edge.source === currentNodeId && 
      (!condition || edge.sourceHandle === condition)
    );
    
    return outgoingEdges.map(edge => 
      this.nodes.find(node => node.id === edge.target)
    ).filter(Boolean) as Node[];
  }

  async executeNode(node: Node): Promise<{
    output: string;
    nextNodes: Node[];
    shouldWaitForInput?: boolean;
    inputPrompt?: string;
  }> {
    switch (node.type) {
      case 'startNode':
        return {
          output: 'Flow started',
          nextNodes: this.getNextNodes(node.id),
        };

      case 'textNode':
        return {
          output: this.interpolateVariables(node.data.content || 'No message content'),
          nextNodes: this.getNextNodes(node.id),
        };

      case 'audioNode':
        return {
          output: `🔊 Audio: ${this.interpolateVariables(node.data.content || 'No audio content')} (Voice: ${node.data.voice || 'alloy'})`,
          nextNodes: this.getNextNodes(node.id),
        };

      case 'imageNode':
        return {
          output: `🖼️ Image: ${this.interpolateVariables(node.data.content || 'No image description')} (Size: ${node.data.size || '1024x1024'})`,
          nextNodes: this.getNextNodes(node.id),
        };

      case 'userInputNode':
        return {
          output: this.interpolateVariables(node.data.content || 'Please provide input'),
          nextNodes: this.getNextNodes(node.id),
          shouldWaitForInput: true,
          inputPrompt: node.data.variableName || 'user_input',
        };

      case 'aiNode':
        const systemMessage = node.data.systemMessage || 'You are a helpful assistant.';
        const model = node.data.model || 'gpt-4o-mini';
        const temperature = node.data.temperature || 0.7;
        const userMessage = this.interpolateVariables(node.data.userMessage || 'Hello');
        
        const aiResponse = await this.callOpenAI(systemMessage, userMessage, model, temperature);
        return {
          output: `🤖 AI: ${aiResponse}`,
          nextNodes: this.getNextNodes(node.id),
        };

      case 'conditionNode':
        const conditionResult = this.evaluateCondition(node.data.condition || 'true');
        const nextConditionNodes = this.getNextNodes(node.id, conditionResult ? 'true' : 'false');
        return {
          output: `🔀 Condition: ${node.data.condition} → ${conditionResult ? 'True' : 'False'}`,
          nextNodes: nextConditionNodes,
        };

      default:
        return {
          output: `Unknown node type: ${node.type}`,
          nextNodes: [],
        };
    }
  }

  private interpolateVariables(text: string): string {
    return text.replace(/\{\{(\w+)\}\}/g, (match, varName) => {
      return this.variables[varName] || match;
    });
  }

  private async callOpenAI(systemMessage: string, userMessage: string, model: string, temperature: number): Promise<string> {
    try {
      const response = await fetch('/api/openai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          systemMessage,
          model,
          temperature,
          maxTokens: 150,
        }),
      });

      if (!response.ok) {
        throw new Error(`API call failed: ${response.status}`);
      }

      const data = await response.json();
      return data.response || 'No response generated';
    } catch (error) {
      console.error('Error calling OpenAI:', error);
      // Fallback to simulated response
      return this.simulateAIResponse(systemMessage);
    }
  }

  private async simulateAIResponse(systemMessage: string): Promise<string> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simple response simulation based on system message
    const responses = [
      "I understand. How can I help you with that?",
      "That's interesting. Let me think about that for a moment.",
      "I'd be happy to assist you with that request.",
      "Based on what you've told me, here's what I think...",
      "Let me provide you with some helpful information about that.",
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private evaluateCondition(condition: string): boolean {
    try {
      // Simple condition evaluation - in real implementation, this would be more sophisticated
      const interpolatedCondition = this.interpolateVariables(condition);
      
      // Handle simple comparisons
      if (interpolatedCondition.includes('==')) {
        const [left, right] = interpolatedCondition.split('==').map(s => s.trim());
        return left === right;
      }
      
      if (interpolatedCondition.includes('!=')) {
        const [left, right] = interpolatedCondition.split('!=').map(s => s.trim());
        return left !== right;
      }
      
      if (interpolatedCondition.includes('contains')) {
        const [text, searchTerm] = interpolatedCondition.split('contains').map(s => s.trim());
        return text.toLowerCase().includes(searchTerm.toLowerCase());
      }
      
      // Default to true for simple boolean expressions
      return interpolatedCondition.toLowerCase() === 'true';
    } catch (error) {
      console.error('Error evaluating condition:', error);
      return false;
    }
  }

  setVariable(key: string, value: any): void {
    this.variables[key] = value;
    this.onVariableUpdate(key, value);
  }
}

export default function FlowEngine({ nodes, edges, variables, onVariableUpdate }: FlowEngineProps) {
  return null; // This is a utility component, no UI needed
}
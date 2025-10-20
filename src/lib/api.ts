import { Node, Edge } from 'reactflow';

export interface Flow {
  id: string;
  name: string;
  nodes: Node[];
  edges: Edge[];
  createdAt: string;
  updatedAt: string;
}

export interface FlowSummary {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

// Flow API functions
export async function getFlows(): Promise<FlowSummary[]> {
  const response = await fetch('/api/flows');
  if (!response.ok) {
    throw new Error('Failed to fetch flows');
  }
  const data = await response.json();
  return data.flows;
}

export async function getFlow(id: string): Promise<Flow> {
  const response = await fetch(`/api/flows/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch flow');
  }
  const data = await response.json();
  return data.flow;
}

export async function createFlow(name: string, nodes: Node[], edges: Edge[]): Promise<Flow> {
  const response = await fetch('/api/flows', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, nodes, edges }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to create flow');
  }
  
  const data = await response.json();
  return data.flow;
}

export async function updateFlow(id: string, name: string, nodes: Node[], edges: Edge[]): Promise<Flow> {
  const response = await fetch(`/api/flows/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, nodes, edges }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to update flow');
  }
  
  const data = await response.json();
  return data.flow;
}

export async function deleteFlow(id: string): Promise<void> {
  const response = await fetch(`/api/flows/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    throw new Error('Failed to delete flow');
  }
}

// OpenAI API functions
export interface OpenAIModel {
  id: string;
  name: string;
  description: string;
}

export async function getOpenAIModels(): Promise<OpenAIModel[]> {
  const response = await fetch('/api/openai/models');
  if (!response.ok) {
    throw new Error('Failed to fetch OpenAI models');
  }
  const data = await response.json();
  return data.models;
}

export async function callOpenAI(
  message: string,
  systemMessage?: string,
  model?: string,
  temperature?: number,
  maxTokens?: number
): Promise<string> {
  const response = await fetch('/api/openai/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      systemMessage,
      model,
      temperature,
      maxTokens,
    }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to call OpenAI');
  }
  
  const data = await response.json();
  return data.response;
}
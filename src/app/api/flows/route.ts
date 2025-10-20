import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const FLOWS_DIR = path.join(process.cwd(), 'data', 'flows');

// Ensure flows directory exists
async function ensureFlowsDir() {
  try {
    await fs.access(FLOWS_DIR);
  } catch {
    await fs.mkdir(FLOWS_DIR, { recursive: true });
  }
}

// GET /api/flows - Get all flows
export async function GET() {
  try {
    await ensureFlowsDir();
    const files = await fs.readdir(FLOWS_DIR);
    const flows = [];

    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(FLOWS_DIR, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const flowData = JSON.parse(content);
        flows.push({
          id: file.replace('.json', ''),
          name: flowData.name || 'Untitled Flow',
          createdAt: flowData.createdAt,
          updatedAt: flowData.updatedAt,
        });
      }
    }

    return NextResponse.json({ flows });
  } catch (error) {
    console.error('Error getting flows:', error);
    return NextResponse.json(
      { error: 'Failed to get flows' },
      { status: 500 }
    );
  }
}

// POST /api/flows - Create a new flow
export async function POST(request: NextRequest) {
  try {
    await ensureFlowsDir();
    const body = await request.json();
    const { name, nodes, edges } = body;

    if (!name || !nodes || !edges) {
      return NextResponse.json(
        { error: 'Missing required fields: name, nodes, edges' },
        { status: 400 }
      );
    }

    const flowId = `flow_${Date.now()}`;
    const flowData = {
      id: flowId,
      name,
      nodes,
      edges,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const filePath = path.join(FLOWS_DIR, `${flowId}.json`);
    await fs.writeFile(filePath, JSON.stringify(flowData, null, 2));

    return NextResponse.json({ 
      message: 'Flow created successfully',
      flow: flowData 
    });
  } catch (error) {
    console.error('Error creating flow:', error);
    return NextResponse.json(
      { error: 'Failed to create flow' },
      { status: 500 }
    );
  }
}
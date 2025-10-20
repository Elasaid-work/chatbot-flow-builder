import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const FLOWS_DIR = path.join(process.cwd(), 'data', 'flows');

// GET /api/flows/[id] - Get a specific flow
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const filePath = path.join(FLOWS_DIR, `${id}.json`);
    
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const flowData = JSON.parse(content);
      return NextResponse.json({ flow: flowData });
    } catch (error) {
      return NextResponse.json(
        { error: 'Flow not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error getting flow:', error);
    return NextResponse.json(
      { error: 'Failed to get flow' },
      { status: 500 }
    );
  }
}

// PUT /api/flows/[id] - Update a specific flow
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { name, nodes, edges } = body;

    if (!name || !nodes || !edges) {
      return NextResponse.json(
        { error: 'Missing required fields: name, nodes, edges' },
        { status: 400 }
      );
    }

    const filePath = path.join(FLOWS_DIR, `${id}.json`);
    
    // Check if flow exists
    try {
      const existingContent = await fs.readFile(filePath, 'utf-8');
      const existingFlow = JSON.parse(existingContent);
      
      const updatedFlow = {
        ...existingFlow,
        name,
        nodes,
        edges,
        updatedAt: new Date().toISOString(),
      };

      await fs.writeFile(filePath, JSON.stringify(updatedFlow, null, 2));
      
      return NextResponse.json({ 
        message: 'Flow updated successfully',
        flow: updatedFlow 
      });
    } catch (error) {
      return NextResponse.json(
        { error: 'Flow not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error updating flow:', error);
    return NextResponse.json(
      { error: 'Failed to update flow' },
      { status: 500 }
    );
  }
}

// DELETE /api/flows/[id] - Delete a specific flow
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const filePath = path.join(FLOWS_DIR, `${id}.json`);
    
    try {
      await fs.unlink(filePath);
      return NextResponse.json({ message: 'Flow deleted successfully' });
    } catch (error) {
      return NextResponse.json(
        { error: 'Flow not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error deleting flow:', error);
    return NextResponse.json(
      { error: 'Failed to delete flow' },
      { status: 500 }
    );
  }
}
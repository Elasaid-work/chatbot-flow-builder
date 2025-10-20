import { NextResponse } from 'next/server';

// GET /api/openai/models - Get available OpenAI models
export async function GET() {
  try {
    // Check for OpenAI API key
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // Return default models if no API key is configured
      const defaultModels = [
        { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and efficient for most tasks' },
        { id: 'gpt-4', name: 'GPT-4', description: 'More capable, better at complex tasks' },
        { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Latest GPT-4 with improved performance' },
      ];
      
      return NextResponse.json({ 
        models: defaultModels,
        note: 'OpenAI API key not configured. Showing default models.' 
      });
    }

    // Call OpenAI API to get available models
    const response = await fetch('https://api.openai.com/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenAI API error:', errorData);
      
      // Return default models on error
      const defaultModels = [
        { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and efficient for most tasks' },
        { id: 'gpt-4', name: 'GPT-4', description: 'More capable, better at complex tasks' },
        { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Latest GPT-4 with improved performance' },
      ];
      
      return NextResponse.json({ 
        models: defaultModels,
        note: 'Failed to fetch from OpenAI. Showing default models.' 
      });
    }

    const data = await response.json();
    
    // Filter and format chat models
    const chatModels = data.data
      .filter((model: any) => model.id.includes('gpt'))
      .map((model: any) => ({
        id: model.id,
        name: model.id.toUpperCase().replace(/-/g, ' '),
        description: getModelDescription(model.id),
      }))
      .sort((a: any, b: any) => a.name.localeCompare(b.name));

    return NextResponse.json({ models: chatModels });
  } catch (error) {
    console.error('Error fetching models:', error);
    
    // Return default models on error
    const defaultModels = [
      { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and efficient for most tasks' },
      { id: 'gpt-4', name: 'GPT-4', description: 'More capable, better at complex tasks' },
      { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Latest GPT-4 with improved performance' },
    ];
    
    return NextResponse.json({ 
      models: defaultModels,
      note: 'Error occurred. Showing default models.' 
    });
  }
}

function getModelDescription(modelId: string): string {
  const descriptions: { [key: string]: string } = {
    'gpt-3.5-turbo': 'Fast and efficient for most tasks',
    'gpt-3.5-turbo-16k': 'GPT-3.5 with extended context window',
    'gpt-4': 'More capable, better at complex tasks',
    'gpt-4-turbo': 'Latest GPT-4 with improved performance',
    'gpt-4-32k': 'GPT-4 with extended context window',
  };
  
  return descriptions[modelId] || 'OpenAI language model';
}
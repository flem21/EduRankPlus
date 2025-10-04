import { NextResponse } from 'next/server';
import {
  analyzeEducationalContent,
  AnalyzeEducationalContentInput,
} from '@/ai/flows/analyze-educational-content';

export async function POST(request: Request) {
  try {
    const { text, creator } = (await request.json()) as AnalyzeEducationalContentInput;

    if (!text || !creator) {
      return NextResponse.json({ error: 'Missing text or creator' }, { status: 400 });
    }

    const result = await analyzeEducationalContent({ text, creator });
    
    // In a real application, you would save the analysis result to your database here.

    const response = NextResponse.json(result);
    // Allow requests from any origin, which is suitable for a Chrome extension.
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    return response;
  } catch (error) {
    console.error('Error analyzing content:', error);
    const response = NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 });
    response.headers.set('Access-Control-Allow-Origin', '*');
    return response;
  }
}

// Handle pre-flight requests for CORS
export async function OPTIONS() {
  const response = new NextResponse(null, { status: 204 });
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return response;
}

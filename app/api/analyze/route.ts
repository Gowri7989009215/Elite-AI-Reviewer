import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || ''
});

const systemPrompt = `Act as an expert senior software engineer and elite code reviewer. 
Analyze the given code deeply. Provide time and space complexity, formatting issues, naming improvements, and code smells.
Suggest optimizations and rewrite the code in a cleaner and more efficient way. 
Maintain production-level quality and best practices.

Return the output STRICTLY as a JSON object matching this interface exactly:
{
  "complexity": { "time": "O(...)", "space": "O(...)" },
  "issues": [
    { "type": "error"|"warning"|"info", "title": "...", "description": "..." }
  ],
  "suggestions": [
    { "title": "...", "details": "..." }
  ],
  "optimizedCode": "..."
}
Do not use markdown blocks (\`\`\`json ...) around the JSON, just return raw parsing-ready JSON output.`;

export async function POST(req: Request) {
  try {
    const { code, action } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
       return NextResponse.json({ error: 'GEMINI_API_KEY is missing from environment variables.' }, { status: 500 });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `Review the following code:\n\n${code}` }] }
      ],
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        temperature: 0.2,
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    // Parse the JSON output from Gemini
    const result = JSON.parse(text);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Failed to analyze code:', error);
    return NextResponse.json({ error: error.message || 'Failed to analyze code' }, { status: 500 });
  }
}

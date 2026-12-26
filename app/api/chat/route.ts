import { NextRequest, NextResponse } from 'next/server';

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';
const MAX_MESSAGE_LENGTH = 500;

// Runs on the server so that the Gemini key never reaches the browser.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'Chat is not configured' }, { status: 503 });

  const prompt = body.language === 'ar'
    ? `أنت مساعد ZOD. أجب باختصار. المستخدم: ${message}`
    : `You are ZOD Assistant for ZOD Manpower. Answer concisely. User: ${message}`;

  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 200, temperature: 0.7 },
      }),
    });
    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!response.ok || !text) throw new Error(`Gemini returned ${response.status}`);
    return NextResponse.json({ text });
  } catch (error: any) {
    console.error('Chat error:', error.message);
    return NextResponse.json({ error: 'Chat is unavailable' }, { status: 502 });
  }
}

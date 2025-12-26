import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { tone } = await request.json();

    const tonePrompts: Record<string, string> = {
      motivational: 'Generate a short, powerful motivational quote in 1-2 sentences that inspires action and determination.',
      funny: 'Generate a short, witty and humorous quote in 1-2 sentences that makes people smile.',
      inspirational: 'Generate a short, uplifting and inspirational quote in 1-2 sentences that touches the heart.',
    };

    const prompt = tonePrompts[tone] || tonePrompts.motivational;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a wise quote generator. Generate only the quote text without quotation marks or attribution.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 100,
      temperature: 0.9,
    });

    const quote = completion.choices[0]?.message?.content?.trim() || 'Unable to generate quote.';

    return NextResponse.json({ quote });
  } catch (error) {
    console.error('Error generating quote:', error);
    return NextResponse.json(
      { error: 'Failed to generate quote. Please try again.' },
      { status: 500 }
    );
  }
}

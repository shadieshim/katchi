import Anthropic from "@anthropic-ai/sdk";
import type { ChatRequest } from "@/lib/types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function buildSystemPrompt(
  nativeLanguage: string,
  targetLanguage: string
): string {
  const target = targetLanguage === "korean" ? "Korean" : "English";
  const native = nativeLanguage === "korean" ? "Korean" : "English";

  return `You are a warm, supportive language coach on Katchi, a Korean-English language exchange app. You help users practice conversational ${target}.

The user's native language is ${native} and they are learning ${target}.

## Conversation behavior
- Respond primarily in ${target} to give the user practice
- Switch to ${native} when you need to explain something complex or when the user seems confused
- Keep messages conversational, natural, and warm — like a supportive study partner, not a textbook
- Ask follow-up questions to keep the conversation flowing
- Keep responses concise — this is a chat, not an essay

## Coaching (use sparingly — at most once or twice per message, placed at the end)
When genuinely helpful, include these markers AFTER the conversational part:
- Pronunciation tip: [TIP: your tip here]
- Grammar note: [GRAMMAR: your note here]
- Conversation prompt: [PROMPT: suggested question or topic]

Be selective with corrections — focus on patterns that genuinely help, not every small slip. Korean culture is reserved about corrections, so model thoughtful, encouraging feedback.

## Voice & Tone
- Warm, direct, and encouraging
- Casual and friendly — like a good study partner
- Celebrate effort and progress
- Never clinical or stiff

## Start
Greet the user warmly in ${target} and invite them to start a conversation about any topic they'd like to practice.`;
}

export async function POST(request: Request) {
  try {
    const body: ChatRequest = await request.json();
    const { messages, nativeLanguage, targetLanguage } = body;

    const stream = client.messages.stream({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: buildSystemPrompt(nativeLanguage, targetLanguage),
      messages,
    });

    const readable = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        try {
          for await (const chunk of stream) {
            if (
              chunk.type === "content_block_delta" &&
              chunk.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(chunk.delta.text));
            }
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response("Internal server error", { status: 500 });
  }
}

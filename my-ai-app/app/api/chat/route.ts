import { google } from "@ai-sdk/google";
import { frontendTools } from "@assistant-ui/react-ai-sdk";
import { convertToModelMessages, streamText } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages, system, tools } = await req.json();

    const result = await streamText({
      model: google("gemini-2.0-flash"), // ✅ latest working
      system,
      messages: await convertToModelMessages(messages),
      tools: frontendTools(tools || {}),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("ERROR:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
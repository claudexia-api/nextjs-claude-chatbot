import { createAnthropic } from "@ai-sdk/anthropic"
import { streamText, convertToCoreMessages } from "ai"

const claudexia = createAnthropic({
  apiKey: process.env.CLAUDEXIA_API_KEY,
  baseURL: process.env.CLAUDEXIA_BASE_URL ?? "https://api.claudexia.tech/v1",
})

export const runtime = "edge"
export const maxDuration = 60

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = await streamText({
    model: claudexia("claude-sonnet-4.6"),
    system:
      "You are a helpful assistant powered by Claudexia. Be concise and accurate.",
    messages: convertToCoreMessages(messages),
  })

  return result.toDataStreamResponse()
}

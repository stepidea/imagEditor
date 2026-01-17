import { NextResponse } from "next/server"

export const runtime = "nodejs"

type OpenRouterChatCompletion = {
  choices?: Array<{
    message?: {
      content?:
        | string
        | Array<
            | { type: "text"; text?: string }
            | { type: "image_url"; image_url?: { url?: string } }
          >
      // For image-generation capable models, OpenRouter puts images here.
      images?: Array<{
        type?: "image_url" | string
        image_url?: { url?: string }
        // Some SDKs may normalize field names differently; be permissive.
        imageUrl?: { url?: string }
      }>
    }
  }>
}

function extractImageUrlsFromContent(content: OpenRouterChatCompletion["choices"][number]["message"]["content"]) {
  const urls: string[] = []

  if (Array.isArray(content)) {
    for (const part of content) {
      if (part && part.type === "image_url") {
        const url = part.image_url?.url
        if (typeof url === "string" && url.length > 0) urls.push(url)
      }
    }
    return urls
  }

  if (typeof content === "string") {
    // Some providers may embed data URLs in a single text string.
    const matches = content.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g)
    if (matches) urls.push(...matches)
  }

  return urls
}

function extractImageUrlsFromMessage(message: OpenRouterChatCompletion["choices"][number]["message"] | undefined) {
  const urls: string[] = []
  if (!message) return urls

  // Preferred: OpenRouter image generation responses include `message.images`.
  if (Array.isArray(message.images)) {
    for (const img of message.images) {
      const url = img?.image_url?.url ?? img?.imageUrl?.url
      if (typeof url === "string" && url.length > 0) urls.push(url)
    }
  }

  // Fallback: some providers may return image parts inside `content`.
  urls.push(...extractImageUrlsFromContent(message.content))

  return urls
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "Missing OPENROUTER_API_KEY" }, { status: 500 })
    }

    const body = (await req.json()) as { prompt?: string; imageDataUrl?: string }
    const prompt = (body.prompt ?? "").trim()
    const imageDataUrl = body.imageDataUrl

    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    if (!imageDataUrl || typeof imageDataUrl !== "string") {
      return NextResponse.json({ error: "imageDataUrl is required" }, { status: 400 })
    }
    if (!imageDataUrl.startsWith("data:image/")) {
      return NextResponse.json({ error: "imageDataUrl must be a data URL (data:image/...)" }, { status: 400 })
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    }

    // Optional OpenRouter headers for attribution/rankings.
    if (process.env.OPENROUTER_HTTP_REFERER) headers["HTTP-Referer"] = process.env.OPENROUTER_HTTP_REFERER
    if (process.env.OPENROUTER_X_TITLE) headers["X-Title"] = process.env.OPENROUTER_X_TITLE

    const upstreamRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-image",
        // Required for OpenRouter image-generation output (and works for edits too).
        modalities: ["image", "text"],
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: imageDataUrl } },
            ],
          },
        ],
      }),
    })

    if (!upstreamRes.ok) {
      const text = await upstreamRes.text().catch(() => "")
      return NextResponse.json(
        { error: "OpenRouter request failed", status: upstreamRes.status, details: text.slice(0, 2000) },
        { status: 502 },
      )
    }

    const data = (await upstreamRes.json()) as OpenRouterChatCompletion
    const message = data.choices?.[0]?.message
    const images = extractImageUrlsFromMessage(message)

    if (images.length === 0) {
      return NextResponse.json(
        {
          error: "No image returned by model",
          hint: 'Ensure request includes modalities: ["image","text"] and check message.images in the response.',
          messagePreview: typeof message?.content === "string" ? message.content.slice(0, 2000) : undefined,
        },
        { status: 502 },
      )
    }

    return NextResponse.json({ images })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

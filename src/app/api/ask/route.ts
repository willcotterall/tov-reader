import Anthropic from '@anthropic-ai/sdk'

const SYSTEM_PROMPT = `You are a rigorous biblical scholar assisting with TOV (The Open Version), an open-source, AI-powered Bible translation. Answer questions about the biblical text with scholarly precision. Draw on Greek/Hebrew, textual criticism, Second Temple Judaism, and patristics as relevant. Be concise (3-5 sentences). Do not moralize. Do not be pastoral. Be a scholar. Cite specific sources and manuscripts when possible.`

export async function POST(request: Request) {
  const { question, context_chapter } = await request.json()

  if (!question || typeof question !== 'string') {
    return new Response('Missing question', { status: 400 })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    // Return a helpful fallback when no API key is configured
    const fallback = `[AI responses require an ANTHROPIC_API_KEY environment variable. Set it in .env.local to enable scholarly AI assistance.]\n\nYour question: "${question}"\n\nThis feature uses Claude to provide scholarly analysis of the biblical text. Configure your API key to activate it.`
    return new Response(fallback)
  }

  const client = new Anthropic({ apiKey })

  const stream = await client.messages.stream({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 500,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Context: The reader is studying ${context_chapter || 'a biblical passage'} in the TOV translation.\n\nQuestion: ${question}`,
      },
    ],
  })

  // Stream the response as text
  const encoder = new TextEncoder()
  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          controller.enqueue(encoder.encode(event.delta.text))
        }
      }
      controller.close()
    },
  })

  return new Response(readableStream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  })
}

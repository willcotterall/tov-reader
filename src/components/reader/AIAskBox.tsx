'use client'

import { useState, useRef, useCallback } from 'react'

interface Props {
  chapterId: string
}

export default function AIAskBox({ chapterId }: Props) {
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const handleAsk = useCallback(async () => {
    if (!question.trim() || isStreaming) return

    setResponse('')
    setIsStreaming(true)
    abortRef.current = new AbortController()

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context_chapter: chapterId }),
        signal: abortRef.current.signal,
      })

      if (!res.ok || !res.body) {
        setResponse('Unable to get a response. Please try again.')
        setIsStreaming(false)
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
        setResponse(accumulated)
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setResponse('An error occurred. Please try again.')
      }
    } finally {
      setIsStreaming(false)
    }
  }, [question, chapterId, isStreaming])

  return (
    <div>
      <h3
        style={{
          fontFamily: 'var(--font-ui)',
          fontSize: 'var(--text-xs)',
          fontWeight: 600,
          color: 'var(--ink-3)',
          letterSpacing: 'var(--tracking-caps)',
          textTransform: 'uppercase',
          marginBottom: 'var(--space-3)',
        }}
      >
        Ask About This Text
      </h3>

      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAsk()
          }}
          placeholder="e.g. Why is logos translated 'Word'?"
          className="flex-1 px-3 py-2 rounded-lg outline-none"
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--text-sm)',
            background: 'var(--paper)',
            border: '1px solid var(--border)',
            color: 'var(--ink)',
          }}
          disabled={isStreaming}
        />
        <button
          onClick={handleAsk}
          disabled={isStreaming || !question.trim()}
          className="px-3 py-2 rounded-lg shrink-0 transition-colors"
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--text-sm)',
            fontWeight: 500,
            background: isStreaming || !question.trim() ? 'var(--paper-3)' : 'var(--gold)',
            color: isStreaming || !question.trim() ? 'var(--ink-3)' : '#fff',
            cursor: isStreaming || !question.trim() ? 'not-allowed' : 'pointer',
          }}
        >
          {isStreaming ? 'Thinking...' : 'Ask'}
        </button>
      </div>

      {/* Response */}
      {response && (
        <div
          className="rounded-lg p-4"
          style={{
            background: 'var(--paper)',
            border: '1px solid var(--border)',
          }}
        >
          <p className="ai-response whitespace-pre-wrap">{response}</p>
          {isStreaming && (
            <span
              className="inline-block w-2 h-4 ml-0.5 animate-pulse"
              style={{ background: 'var(--gold)' }}
            />
          )}
          <p
            className="mt-3 pt-2"
            style={{
              borderTop: '1px solid var(--border)',
              fontFamily: 'var(--font-ui)',
              fontSize: 'var(--text-xs)',
              color: 'var(--ink-4)',
              fontStyle: 'italic',
            }}
          >
            AI responses are scholarly analysis, not doctrinal authority.
          </p>
        </div>
      )}
    </div>
  )
}

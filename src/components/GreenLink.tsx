
import { useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import ReactMarkdown from 'react-markdown'
import { getToken } from '../utils/auth'

type Message = {
  id: number
  text: string
  sender: 'user' | 'assistant'
}

const suggestions = [
  'Help me write a food donation description',
  'How does food pickup work?',
  'How can I reduce food waste?',
]

function GreenLink() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [nextId, setNextId] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = async (text: string) => {
    const trimmedText = text.trim()

    if (!trimmedText || isLoading) return

    const userMessage: Message = {
      id: nextId,
      text: trimmedText,
      sender: 'user',
    }

    const updatedMessages = [...messages, userMessage]

    setMessages(updatedMessages)
    setNextId((previous) => previous + 1)
    setInput('')
    setIsLoading(true)

    try {
      const token = getToken()

      if (!token) {
        throw new Error('Please log in again to use GreenLink.')
      }

      const conversation = updatedMessages.map((message) => ({
        role: message.sender,
        content: message.text,
      }))

      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          messages: conversation,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to get a response.')
      }

      const assistantMessage: Message = {
        id: nextId + 1,
        text: data.reply || 'I could not generate a response. Please try again.',
        sender: 'assistant',
      }

      setMessages((previous) => [...previous, assistantMessage])
      setNextId((previous) => previous + 1)
    } catch (error) {
      const errorMessage: Message = {
        id: nextId + 1,
        text:
          error instanceof Error
            ? error.message
            : 'GreenLink is temporarily unavailable. Please try again.',
        sender: 'assistant',
      }

      setMessages((previous) => [...previous, errorMessage])
      setNextId((previous) => previous + 1)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendMessage(input)
  }

  return createPortal(
    <>
      {isOpen && (
        <section
          role="dialog"
          aria-label="GreenLink AI Food Rescue Assistant"
          className="fixed bottom-24 right-3 z-9999 flex h-128 max-h-screen w-11/12 max-w-sm flex-col overflow-hidden rounded-2xl border border-brand-100 bg-cream shadow-2xl sm:right-5"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center gap-3 bg-brand-800 px-4 py-4 text-white">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-2xl">
              🤖
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="font-bold">GreenLink</h2>
              <p className="text-xs text-brand-100">
                AI Food Rescue Assistant
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-green-200">
                <span className="h-2 w-2 rounded-full bg-green-300" />
                Here to help
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close GreenLink"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-2xl text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              ×
            </button>
          </div>

          {/* Conversation */}
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="flex min-h-full flex-col justify-center">
                <div className="mb-5 text-center">
                  <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-3xl">
                    🤖
                  </div>

                  <h3 className="text-lg font-bold text-brand-900">
                    Hello! I'm GreenLink
                  </h3>

                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">
                    Your AI assistant for food donations, food rescue and
                    community support.
                  </p>
                </div>

                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
                  How can I help?
                </p>

                <div className="space-y-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => sendMessage(suggestion)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-brand-100 bg-white px-3 py-3 text-left text-sm text-ink transition hover:border-brand-400 hover:bg-brand-50"
                    >
                      <span>{suggestion}</span>
                      <span className="shrink-0 text-brand-600">→</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-11/12 rounded-2xl px-4 py-3 text-sm leading-6 ${
                      message.sender === 'user'
                        ? 'whitespace-pre-wrap wrap-break-word rounded-br-md bg-brand-100 text-brand-900'
                        : 'min-w-0 rounded-bl-md border border-brand-100 bg-white text-ink'
                    }`}
                  >
                    {message.sender === 'user' ? (
                      message.text
                    ) : (
                      <ReactMarkdown
                        components={{
                          h1: ({ children }) => (
                            <h3 className="mb-2 mt-3 text-base font-bold text-brand-900">
                              {children}
                            </h3>
                          ),
                          h2: ({ children }) => (
                            <h3 className="mb-2 mt-3 text-sm font-bold text-brand-900">
                              {children}
                            </h3>
                          ),
                          h3: ({ children }) => (
                            <h3 className="mb-1 mt-2 font-bold text-brand-900">
                              {children}
                            </h3>
                          ),
                          p: ({ children }) => (
                            <p className="mb-2 last:mb-0">{children}</p>
                          ),
                          ul: ({ children }) => (
                            <ul className="mb-2 ml-4 list-disc space-y-1">
                              {children}
                            </ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="mb-2 ml-4 list-decimal space-y-1">
                              {children}
                            </ol>
                          ),
                          li: ({ children }) => <li>{children}</li>,
                          strong: ({ children }) => (
                            <strong className="font-bold text-brand-900">
                              {children}
                            </strong>
                          ),
                          a: ({ href, children }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noreferrer"
                              className="text-brand-700 underline hover:text-brand-900"
                            >
                              {children}
                            </a>
                          ),
                          blockquote: ({ children }) => (
                            <blockquote className="my-2 border-l-2 border-brand-300 pl-3 text-muted">
                              {children}
                            </blockquote>
                          ),
                        }}
                      >
                        {message.text}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              ))
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-brand-100 bg-white px-4 py-3 text-sm text-muted">
                  GreenLink is thinking...
                </div>
              </div>
            )}
          </div>

          {/* Message input */}
          <div className="shrink-0 border-t border-brand-100 bg-white p-3">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type your message..."
                aria-label="Message GreenLink"
                className="min-w-0 flex-1 rounded-xl bg-cream px-3 py-3 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-brand-300"
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ➤
              </button>
            </form>

            <p className="mt-2 text-center text-xs text-muted">
              Powered by local AI · Ollama
            </p>
          </div>
        </section>
      )}

      {/* Persistent launcher */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="Toggle GreenLink assistant"
        aria-expanded={isOpen}
        className="fixed bottom-4 right-4 z-9999 flex max-w-11/12 items-center gap-2 rounded-full bg-brand-800 px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-brand-900 focus:outline-none focus:ring-4 focus:ring-brand-200"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-xl">
          🤖
        </span>
        <span>Need help? Ask GreenLink</span>
      </button>
    </>,
    document.body
  )
}

export default GreenLink

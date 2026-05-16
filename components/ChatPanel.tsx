"use client"

import { useRef, useEffect, useState, type FormEvent, type KeyboardEvent } from "react"
import { Send } from "lucide-react"
import ChatMessage from "@/components/ChatMessage"
import type { Message } from "@/lib/storage"

interface ChatPanelProps {
  messages: Message[]
  isLoading: boolean
  onSend: (text: string) => void
}

export default function ChatPanel({ messages, isLoading, onSend }: ChatPanelProps) {
  const [input, setInput] = useState("")
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  // Auto-grow textarea
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`
  }, [input])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || isLoading) return
    onSend(trimmed)
    setInput("")
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      const trimmed = input.trim()
      if (!trimmed || isLoading) return
      onSend(trimmed)
      setInput("")
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4 scrollbar-thin">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center select-none gap-3">
            <div className="w-14 h-14 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <span className="font-display text-orange-500 text-xl tracking-widest">FC</span>
            </div>
            <div>
              <div className="font-display text-white text-2xl tracking-widest uppercase mb-1">
                Ready When You Are
              </div>
              <p className="font-body text-zinc-500 text-sm max-w-xs leading-relaxed">
                Ask about workouts, nutrition, fat loss, muscle building, or anything fitness.
              </p>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex justify-start animate-fade-in-up">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <span className="font-display text-black text-[10px] tracking-widest">FC</span>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm px-4 py-3.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="border-t border-zinc-800 px-4 py-4 flex-shrink-0">
        <form onSubmit={handleSubmit} className="flex gap-3 items-end">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your coach anything..."
            rows={1}
            className="flex-1 resize-none bg-zinc-900 border border-zinc-700/70 rounded-xl px-4 py-3 text-white placeholder-zinc-600 font-body text-sm focus:outline-none focus:border-orange-500/50 transition-colors scrollbar-thin"
            style={{ lineHeight: "1.6", minHeight: "44px", maxHeight: "128px" }}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex-shrink-0 w-11 h-11 rounded-xl bg-orange-500 hover:bg-orange-400 active:bg-orange-600 disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-150 flex items-center justify-center text-black shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40"
          >
            <Send size={15} strokeWidth={2.5} />
          </button>
        </form>
        <p className="text-zinc-700 text-xs font-body mt-2 px-1">
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}

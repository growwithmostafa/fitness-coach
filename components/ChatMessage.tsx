"use client"

import ReactMarkdown from "react-markdown"
import type { Message } from "@/lib/storage"

interface ChatMessageProps {
  message: Message
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user"

  if (isUser) {
    return (
      <div className="flex justify-end animate-fade-in-up">
        <div className="bg-zinc-800 border border-zinc-700/60 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[78%] font-body text-sm leading-relaxed">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start animate-fade-in-up">
      <div className="flex gap-3 max-w-[85%]">
        {/* Coach avatar */}
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center mt-0.5 shadow-lg shadow-orange-500/20">
          <span className="font-display text-black text-[10px] tracking-widest">FC</span>
        </div>

        {/* Message bubble */}
        <div className="bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-2xl rounded-tl-sm px-4 py-3 font-body text-sm leading-relaxed">
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="mb-1.5 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="mt-1.5 mb-1.5 space-y-0.5 pl-4 list-disc">{children}</ul>,
              ol: ({ children }) => <ol className="mt-1.5 mb-1.5 space-y-0.5 pl-4 list-decimal">{children}</ol>,
              li: ({ children }) => <li className="text-zinc-200">{children}</li>,
              strong: ({ children }) => <strong className="text-orange-400 font-semibold">{children}</strong>,
              em: ({ children }) => <em className="text-zinc-300 italic">{children}</em>,
              code: ({ children }) => (
                <code className="bg-zinc-800 text-orange-300 px-1 py-0.5 rounded text-xs font-mono">
                  {children}
                </code>
              ),
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useChat } from "@/hooks/useChat"
import ChatPanel from "@/components/ChatPanel"
import ProgressPanel from "@/components/ProgressPanel"
import LevelUpToast from "@/components/LevelUpToast"
import { getLevel, getXPProgress } from "@/lib/gamification"

export default function Home() {
  const {
    messages,
    totalMessages,
    isLoading,
    showLevelUp,
    levelUpTitle,
    sendMessage,
    dismissLevelUp,
  } = useChat()

  const mobileLevel = getLevel(totalMessages)
  const mobileXP = getXPProgress(totalMessages)

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800 flex-shrink-0 bg-zinc-950/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
            <span className="font-display text-black text-[11px] tracking-widest">FC</span>
          </div>
          <span className="font-display text-white text-xl tracking-[0.15em] uppercase">
            FitCoach
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="font-body text-zinc-600 text-xs">Coach online</span>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat — fills all remaining space */}
        <div className="flex-1 overflow-hidden min-w-0">
          <ChatPanel messages={messages} isLoading={isLoading} onSend={sendMessage} />
        </div>

        {/* Progress sidebar — desktop only */}
        <aside className="w-60 flex-shrink-0 hidden md:flex flex-col border-l border-zinc-800 overflow-y-auto scrollbar-thin bg-zinc-950/50">
          <ProgressPanel totalMessages={totalMessages} />
        </aside>
      </div>

      {/* Mobile progress strip */}
      <div className="md:hidden border-t border-zinc-800 px-4 py-2.5 flex items-center gap-4 flex-shrink-0 bg-zinc-950/80">
        <span className="font-display text-orange-500 text-sm tracking-wide uppercase whitespace-nowrap">
          {mobileLevel.emoji} {mobileLevel.title}
        </span>
        <div className="flex-1">
          <div className="w-full bg-zinc-800 rounded-full h-1">
            <div
              className="h-full bg-orange-500 rounded-full transition-all duration-700"
              style={{ width: `${mobileXP.percent}%` }}
            />
          </div>
        </div>
        <span className="font-body text-zinc-600 text-xs whitespace-nowrap">
          {totalMessages} msgs
        </span>
      </div>

      <LevelUpToast show={showLevelUp} title={levelUpTitle} onDismiss={dismissLevelUp} />
    </div>
  )
}

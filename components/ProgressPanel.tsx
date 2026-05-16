"use client"

import XPBar from "@/components/XPBar"
import { getLevel, getXPProgress, getNextLevel, LEVELS } from "@/lib/gamification"

interface ProgressPanelProps {
  totalMessages: number
}

export default function ProgressPanel({ totalMessages }: ProgressPanelProps) {
  const level = getLevel(totalMessages)
  const xp = getXPProgress(totalMessages)
  const nextLevel = getNextLevel(totalMessages)

  return (
    <div className="flex flex-col h-full px-5 py-6 gap-6">
      {/* Section label */}
      <div className="font-display text-zinc-600 text-[10px] tracking-[0.25em] uppercase">
        Your Progress
      </div>

      {/* Level block */}
      <div>
        <div className="text-3xl mb-2">{level.emoji}</div>
        <div className="font-display text-white text-[2rem] tracking-wide uppercase leading-none">
          {level.title}
        </div>
        <div className="font-body text-zinc-500 text-xs mt-1 leading-snug">{level.description}</div>
        <div className="font-display text-zinc-700 text-xs tracking-[0.2em] uppercase mt-1">
          Level {level.level}
        </div>
      </div>

      {/* XP bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="font-display text-zinc-600 text-[10px] tracking-[0.2em] uppercase">XP</span>
          {!xp.isMaxLevel && (
            <span className="font-body text-zinc-600 text-[11px]">
              {xp.current} / {xp.needed}
            </span>
          )}
        </div>
        <XPBar percent={xp.percent} />
        <div className="mt-2 font-body text-[11px]">
          {xp.isMaxLevel ? (
            <span className="text-orange-500 tracking-wide">Max level reached</span>
          ) : nextLevel ? (
            <span className="text-zinc-600">
              {xp.needed - xp.current} msg{xp.needed - xp.current !== 1 ? "s" : ""} to{" "}
              <span className="text-zinc-400">{nextLevel.title}</span>
            </span>
          ) : null}
        </div>
      </div>

      <div className="border-t border-zinc-800" />

      {/* Stats */}
      <div>
        <div className="font-display text-zinc-600 text-[10px] tracking-[0.25em] uppercase mb-3">Stats</div>
        <div>
          <div className="font-display text-white text-3xl tracking-wide tabular-nums">
            {totalMessages}
          </div>
          <div className="font-body text-zinc-600 text-xs mt-0.5">messages sent</div>
        </div>
      </div>

      <div className="border-t border-zinc-800" />

      {/* Level roadmap */}
      <div>
        <div className="font-display text-zinc-600 text-[10px] tracking-[0.25em] uppercase mb-3">
          Levels
        </div>
        <div className="space-y-2.5">
          {LEVELS.map((l) => {
            const reached = totalMessages >= l.level * 5
            const isCurrent = l.level === level.level
            return (
              <div
                key={l.level}
                className={`flex items-center gap-2.5 transition-colors ${
                  isCurrent
                    ? "text-orange-500"
                    : reached
                    ? "text-zinc-400"
                    : "text-zinc-700"
                }`}
              >
                <span className="text-base leading-none">{l.emoji}</span>
                <span className="font-display text-sm tracking-wide uppercase">{l.title}</span>
                {isCurrent && (
                  <span className="ml-auto font-body text-[9px] text-orange-500/60 tracking-widest uppercase">
                    Now
                  </span>
                )}
                {reached && !isCurrent && (
                  <span className="ml-auto text-zinc-700">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

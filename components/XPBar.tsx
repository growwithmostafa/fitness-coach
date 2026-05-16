"use client"

interface XPBarProps {
  percent: number
  animate?: boolean
}

export default function XPBar({ percent, animate }: XPBarProps) {
  return (
    <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
      <div
        className={`h-full bg-orange-500 rounded-full transition-all duration-700 ease-out ${
          animate ? "animate-xp-pulse" : ""
        }`}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}

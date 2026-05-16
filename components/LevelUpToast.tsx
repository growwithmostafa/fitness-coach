"use client"

interface LevelUpToastProps {
  show: boolean
  title: string
  onDismiss: () => void
}

export default function LevelUpToast({ show, title, onDismiss }: LevelUpToastProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-500 ${
        show ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onDismiss}
      />

      {/* Content */}
      <div className="relative z-10 text-center select-none px-8">
        <div className="font-display text-orange-500 text-base tracking-[0.4em] uppercase mb-4 opacity-80">
          Level Up
        </div>
        <div className="font-display text-white leading-none uppercase"
          style={{ fontSize: "clamp(3.5rem, 12vw, 7rem)", letterSpacing: "0.05em" }}>
          {title}
        </div>
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-orange-500/60" />
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <div className="h-px w-16 bg-orange-500/60" />
        </div>
        <p className="mt-6 font-body text-zinc-500 text-sm tracking-wide">
          Tap anywhere to continue
        </p>
      </div>
    </div>
  )
}

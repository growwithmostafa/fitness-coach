export const MESSAGES_PER_LEVEL = 5

export const LEVELS = [
  { level: 0, title: "Rookie",     emoji: "🔰", description: "Just getting started"  },
  { level: 1, title: "Athlete",    emoji: "⚡", description: "Building the habit"    },
  { level: 2, title: "Challenger", emoji: "🔥", description: "Pushing your limits"   },
  { level: 3, title: "Warrior",    emoji: "🛡️", description: "No days off"           },
  { level: 4, title: "Beast Mode", emoji: "💪", description: "Legendary status"      },
] as const

export type Level = (typeof LEVELS)[number]

export function getLevel(totalMessages: number): Level {
  const idx = Math.min(
    Math.floor(totalMessages / MESSAGES_PER_LEVEL),
    LEVELS.length - 1
  )
  return LEVELS[idx]
}

export function getXPProgress(totalMessages: number): {
  current: number
  needed: number
  percent: number
  isMaxLevel: boolean
} {
  const isMaxLevel = totalMessages >= (LEVELS.length - 1) * MESSAGES_PER_LEVEL
  if (isMaxLevel) {
    return { current: MESSAGES_PER_LEVEL, needed: MESSAGES_PER_LEVEL, percent: 100, isMaxLevel: true }
  }
  const current = totalMessages % MESSAGES_PER_LEVEL
  return {
    current,
    needed: MESSAGES_PER_LEVEL,
    percent: (current / MESSAGES_PER_LEVEL) * 100,
    isMaxLevel: false,
  }
}

export function getNextLevel(totalMessages: number): Level | null {
  const currentIdx = Math.min(
    Math.floor(totalMessages / MESSAGES_PER_LEVEL),
    LEVELS.length - 1
  )
  if (currentIdx >= LEVELS.length - 1) return null
  return LEVELS[currentIdx + 1]
}

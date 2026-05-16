export interface Message {
  id: string
  role: "user" | "coach"
  content: string
  timestamp: number
}

export interface ChatState {
  sessionId: string
  messages: Message[]
  totalMessages: number
}

const STORAGE_KEY = "fitcoach_state"

export function loadState(): ChatState {
  if (typeof window === "undefined") return newState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return newState()
    return JSON.parse(raw) as ChatState
  } catch {
    return newState()
  }
}

export function saveState(state: ChatState): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage unavailable or full — silently skip
  }
}

function newState(): ChatState {
  return {
    sessionId: crypto.randomUUID(),
    messages: [],
    totalMessages: 0,
  }
}

"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { loadState, saveState, type Message, type ChatState } from "@/lib/storage"
import { getLevel } from "@/lib/gamification"

export interface UseChatReturn {
  messages: Message[]
  totalMessages: number
  isLoading: boolean
  showLevelUp: boolean
  levelUpTitle: string
  sendMessage: (text: string) => Promise<void>
  dismissLevelUp: () => void
}

export function useChat(): UseChatReturn {
  const [state, setState] = useState<ChatState>({
    sessionId: "",
    messages: [],
    totalMessages: 0,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [levelUpTitle, setLevelUpTitle] = useState("")

  // Ref keeps sendMessage from holding stale closure over state
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    setState(loadState())
  }, [])

  const sendMessage = useCallback(async (text: string) => {
    const current = stateRef.current

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      timestamp: Date.now(),
    }

    const newTotal = current.totalMessages + 1
    const prevLevel = getLevel(current.totalMessages)
    const newLevel = getLevel(newTotal)

    const withUser: ChatState = {
      ...current,
      messages: [...current.messages, userMessage],
      totalMessages: newTotal,
    }
    setState(withUser)
    saveState(withUser)
    setIsLoading(true)

    if (newLevel.level > prevLevel.level) {
      setLevelUpTitle(newLevel.title)
      setShowLevelUp(true)
      setTimeout(() => setShowLevelUp(false), 3500)
    }

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatInput: text, sessionId: current.sessionId }),
      })

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const data = await res.json()
      const coachMessage: Message = {
        id: crypto.randomUUID(),
        role: "coach",
        content: data.output ?? "I didn't quite catch that. Please try again.",
        timestamp: Date.now(),
      }
      const withCoach: ChatState = {
        ...withUser,
        messages: [...withUser.messages, coachMessage],
      }
      setState(withCoach)
      saveState(withCoach)
    } catch {
      const errMessage: Message = {
        id: crypto.randomUUID(),
        role: "coach",
        content: "Connection issue — please try again in a moment.",
        timestamp: Date.now(),
      }
      setState((prev) => ({ ...prev, messages: [...prev.messages, errMessage] }))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const dismissLevelUp = useCallback(() => setShowLevelUp(false), [])

  return {
    messages: state.messages,
    totalMessages: state.totalMessages,
    isLoading,
    showLevelUp,
    levelUpTitle,
    sendMessage,
    dismissLevelUp,
  }
}

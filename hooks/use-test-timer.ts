"use client"

import { useState, useEffect, useCallback } from "react"
import { toast } from "@/hooks/use-toast"

interface UseTestTimerProps {
  initialTime: number
  onTimeUp: () => void
  userEmail: string
}

export function useTestTimer({ initialTime, onTimeUp, userEmail }: UseTestTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime)
  const [isActive, setIsActive] = useState(false)
  const [startTime, setStartTime] = useState<number | null>(null)

  // Initialize timer from localStorage or start new
  useEffect(() => {
    const savedStartTime = localStorage.getItem("test-start-time")
    if (savedStartTime) {
      const elapsed = Math.floor((Date.now() - Number.parseInt(savedStartTime)) / 1000)
      const remaining = Math.max(0, initialTime - elapsed)
      setTimeRemaining(remaining)
      setStartTime(Number.parseInt(savedStartTime))
      setIsActive(remaining > 0)
    } else {
      const now = Date.now()
      localStorage.setItem("test-start-time", now.toString())
      setStartTime(now)
      setIsActive(true)
    }
  }, [initialTime])

  // Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((time) => {
          const newTime = time - 1

          // Show warnings at specific intervals
          if (newTime === 900) {
            // 15 minutes remaining
            toast({
              title: "Time Warning",
              description: "15 minutes remaining in your test.",
              variant: "destructive",
            })
          } else if (newTime === 300) {
            // 5 minutes remaining
            toast({
              title: "Final Warning",
              description: "Only 5 minutes left! Please review your answers.",
              variant: "destructive",
            })
          } else if (newTime === 60) {
            // 1 minute remaining
            toast({
              title: "Last Minute!",
              description: "Your test will auto-submit in 1 minute.",
              variant: "destructive",
            })
          }

          if (newTime <= 0) {
            onTimeUp()
            return 0
          }

          return newTime
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeRemaining, onTimeUp])

  const pauseTimer = useCallback(() => {
    setIsActive(false)
  }, [])

  const resumeTimer = useCallback(() => {
    setIsActive(true)
  }, [])

  const resetTimer = useCallback(() => {
    setTimeRemaining(initialTime)
    setIsActive(false)
    localStorage.removeItem("test-start-time")
    setStartTime(null)
  }, [initialTime])

  const formatTime = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }, [])

  const getTimeColor = useCallback(() => {
    if (timeRemaining <= 300) return "text-destructive" // Last 5 minutes
    if (timeRemaining <= 900) return "text-warning" // Last 15 minutes
    return "text-foreground"
  }, [timeRemaining])

  const getElapsedTime = useCallback(() => {
    if (!startTime) return 0
    return Math.floor((Date.now() - startTime) / 1000)
  }, [startTime])

  return {
    timeRemaining,
    isActive,
    formatTime,
    getTimeColor,
    getElapsedTime,
    pauseTimer,
    resumeTimer,
    resetTimer,
  }
}

"use client"

import { Clock, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface TestTimerProps {
  timeRemaining: number
  formatTime: (seconds: number) => string
  getTimeColor: () => string
}

export default function TestTimer({ timeRemaining, formatTime, getTimeColor }: TestTimerProps) {
  const isWarning = timeRemaining <= 900 // 15 minutes
  const isCritical = timeRemaining <= 300 // 5 minutes

  return (
    <div className="flex items-center gap-2">
      <Clock className="h-4 w-4 text-muted-foreground" />
      <div className="flex items-center gap-2">
        <span className={`font-mono text-lg font-semibold ${getTimeColor()}`}>{formatTime(timeRemaining)}</span>
        {isCritical && (
          <Badge variant="destructive" className="animate-pulse">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Critical
          </Badge>
        )}
        {isWarning && !isCritical && (
          <Badge className="bg-warning text-warning-foreground">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Warning
          </Badge>
        )}
      </div>
    </div>
  )
}

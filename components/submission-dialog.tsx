"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface SubmissionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: () => void
  submissionPreview: {
    score: number
    totalQuestions: number
    answeredQuestions: number
    percentage: string
    unansweredQuestions: number
  }
  timeRemaining: number
  formatTime: (seconds: number) => string
}

export default function SubmissionDialog({
  open,
  onOpenChange,
  onSubmit,
  submissionPreview,
  timeRemaining,
  formatTime,
}: SubmissionDialogProps) {
  const { answeredQuestions, totalQuestions, unansweredQuestions } = submissionPreview

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Submit Test?
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to submit your test? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Test Summary */}
          <div className="p-4 bg-muted rounded-lg space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4" />
              <span className="font-medium">Test Summary</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Questions Answered</p>
                <p className="font-semibold">
                  {answeredQuestions}/{totalQuestions}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Time Remaining</p>
                <p className="font-semibold flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatTime(timeRemaining)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Completion</span>
              <Badge variant={answeredQuestions === totalQuestions ? "default" : "secondary"}>
                {((answeredQuestions / totalQuestions) * 100).toFixed(0)}%
              </Badge>
            </div>
          </div>

          {/* Warning for unanswered questions */}
          {unansweredQuestions > 0 && (
            <div className="flex items-start gap-2 p-3 bg-warning/10 rounded-lg border border-warning/20">
              <AlertTriangle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-warning">Incomplete Test</p>
                <p className="text-muted-foreground">
                  You have {unansweredQuestions} unanswered question{unansweredQuestions > 1 ? "s" : ""}. These will be
                  marked as incorrect.
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Continue Test
            </Button>
            <Button onClick={onSubmit} className="flex-1">
              Submit Test
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { LogOut, CheckCircle, FileText } from "lucide-react"
import { getQuestionsByRole, type Question } from "@/data/questions"
import { useTestTimer } from "@/hooks/use-test-timer"
import { useTestSubmission } from "@/hooks/use-test-submission"
import TestTimer from "@/components/test-timer"
import SubmissionDialog from "@/components/submission-dialog"

export default function UserTestPage() {
  const { user, logout } = useAuth()
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)

  const { timeRemaining, formatTime, getTimeColor, getElapsedTime } = useTestTimer({
    initialTime: 3600, // 1 hour
    onTimeUp: () => handleAutoSubmit(),
    userEmail: user?.email || "",
  })

  const { submitTest, isTestSubmitted, getSubmissionPreview } = useTestSubmission({
    user: user!,
    questions,
    answers,
    onSubmissionComplete: () => setIsSubmitted(true),
  })

  useEffect(() => {
    if (!user) return

    // Check if test was already submitted
    if (isTestSubmitted()) {
      setIsSubmitted(true)
      return
    }

    // Load questions for user's role
    const roleQuestions = getQuestionsByRole(user.role)
    setQuestions(roleQuestions)

    // Load saved answers
    const savedAnswers = localStorage.getItem(`test-answers-${user.email}`)
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers))
    }
  }, [user, isTestSubmitted])

  useEffect(() => {
    // Save answers to localStorage whenever they change
    if (user && Object.keys(answers).length > 0) {
      localStorage.setItem(`test-answers-${user.email}`, JSON.stringify(answers))
    }
  }, [answers, user])

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }))
  }

  const handleSubmit = () => {
    const timeTaken = getElapsedTime()
    submitTest(timeTaken, false)
    setShowSubmitDialog(false)
  }

  const handleAutoSubmit = () => {
    const timeTaken = getElapsedTime()
    submitTest(timeTaken, true)
  }

  const answeredQuestions = Object.keys(answers).length
  const progress = questions.length > 0 ? (answeredQuestions / questions.length) * 100 : 0

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-success/10 rounded-full">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </div>
            <CardTitle className="text-2xl">Test Completed!</CardTitle>
            <CardDescription>Thank you for taking the {user?.role.toUpperCase()} aptitude test.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Your test has been submitted successfully. The administrator will review your results.
            </p>
            <Button onClick={logout} className="w-full">
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle>Loading Test...</CardTitle>
            <CardDescription>Please wait while we prepare your {user?.role.toUpperCase()} test.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">{user?.role.toUpperCase()} Aptitude Test</h1>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <TestTimer timeRemaining={timeRemaining} formatTime={formatTime} getTimeColor={getTimeColor} />
              <Button variant="outline" onClick={logout} size="sm" className="gap-2 bg-transparent">
                <LogOut className="h-4 w-4" />
                Exit
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-muted-foreground">
              {answeredQuestions}/{questions.length} answered
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="outline">Question {currentQuestionIndex + 1}</Badge>
              {answers[currentQuestion.id] && <CheckCircle className="h-5 w-5 text-success" />}
            </div>
            <CardTitle className="text-lg leading-relaxed">{currentQuestion.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={answers[currentQuestion.id] || ""}
              onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
              className="space-y-3"
            >
              {currentQuestion.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer leading-relaxed">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </Button>

          <div className="flex items-center gap-2">
            {currentQuestionIndex === questions.length - 1 ? (
              <Button onClick={() => setShowSubmitDialog(true)} className="gap-2" disabled={answeredQuestions === 0}>
                <FileText className="h-4 w-4" />
                Submit Test
              </Button>
            ) : (
              <Button
                onClick={() => setCurrentQuestionIndex(Math.min(questions.length - 1, currentQuestionIndex + 1))}
                disabled={currentQuestionIndex === questions.length - 1}
              >
                Next
              </Button>
            )}
          </div>
        </div>

        {/* Question Navigation */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Question Overview</CardTitle>
            <CardDescription>Click on any question number to jump to it</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {questions.map((_, index) => (
                <Button
                  key={index}
                  variant={
                    index === currentQuestionIndex ? "default" : answers[questions[index].id] ? "secondary" : "outline"
                  }
                  size="sm"
                  onClick={() => setCurrentQuestionIndex(index)}
                  className="aspect-square p-0"
                >
                  {index + 1}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <SubmissionDialog
        open={showSubmitDialog}
        onOpenChange={setShowSubmitDialog}
        onSubmit={handleSubmit}
        submissionPreview={getSubmissionPreview()}
        timeRemaining={timeRemaining}
        formatTime={formatTime}
      />
    </div>
  )
}

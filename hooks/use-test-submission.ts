"use client"

import { useCallback } from "react"
import { toast } from "@/hooks/use-toast"
import type { User } from "@/data/credentials"
import type { Question } from "@/data/questions"

interface TestSubmission {
  userId: string
  userEmail: string
  userName: string
  role: string
  answers: Record<string, string>
  score: number
  totalQuestions: number
  submittedAt: string
  timeTaken: number
}

interface UseTestSubmissionProps {
  user: User
  questions: Question[]
  answers: Record<string, string>
  onSubmissionComplete: () => void
}

export function useTestSubmission({ user, questions, answers, onSubmissionComplete }: UseTestSubmissionProps) {
  const calculateScore = useCallback(() => {
    return questions.reduce((score, question) => {
      return answers[question.id] === question.correctAnswer ? score + 1 : score
    }, 0)
  }, [questions, answers])

  const submitTest = useCallback(
    (timeTaken: number, isAutoSubmit = false) => {
      const score = calculateScore()

      const submission: TestSubmission = {
        userId: user.email,
        userEmail: user.email,
        userName: user.name,
        role: user.role,
        answers,
        score,
        totalQuestions: questions.length,
        submittedAt: new Date().toISOString(),
        timeTaken,
      }

      try {
        // Save submission to localStorage
        const existingSubmissions = JSON.parse(localStorage.getItem("test-submissions") || "[]")
        existingSubmissions.push(submission)
        localStorage.setItem("test-submissions", JSON.stringify(existingSubmissions))

        // Mark test as submitted
        localStorage.setItem("test-submitted", user.email)

        // Clean up test data
        localStorage.removeItem(`test-answers-${user.email}`)
        localStorage.removeItem("test-start-time")

        // Show success message
        toast({
          title: isAutoSubmit ? "Test Auto-Submitted" : "Test Submitted Successfully",
          description: `Your score: ${score}/${questions.length} (${((score / questions.length) * 100).toFixed(1)}%)`,
        })

        onSubmissionComplete()
        return true
      } catch (error) {
        toast({
          title: "Submission Error",
          description: "Failed to submit your test. Please try again.",
          variant: "destructive",
        })
        return false
      }
    },
    [user, questions, answers, calculateScore, onSubmissionComplete],
  )

  const isTestSubmitted = useCallback(() => {
    return localStorage.getItem("test-submitted") === user.email
  }, [user.email])

  const getSubmissionPreview = useCallback(() => {
    const score = calculateScore()
    const answeredQuestions = Object.keys(answers).length
    const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0

    return {
      score,
      totalQuestions: questions.length,
      answeredQuestions,
      percentage: percentage.toFixed(1),
      unansweredQuestions: questions.length - answeredQuestions,
    }
  }, [questions, answers, calculateScore])

  return {
    submitTest,
    isTestSubmitted,
    getSubmissionPreview,
    calculateScore,
  }
}

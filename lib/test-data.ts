import type { User } from "@/data/credentials"
import type { Question } from "@/data/questions"

export interface TestSession {
  id: string
  userId: string
  userEmail: string
  role: string
  startTime: number
  endTime?: number
  isCompleted: boolean
  answers: Record<string, string>
  currentQuestionIndex: number
}

export interface TestSubmission {
  id: string
  userId: string
  userEmail: string
  userName: string
  role: string
  answers: Record<string, string>
  score: number
  totalQuestions: number
  submittedAt: string
  timeTaken: number
  percentage: number
}

export class TestDataManager {
  private static readonly STORAGE_KEYS = {
    SESSIONS: "test-sessions",
    SUBMISSIONS: "test-submissions",
    USER_ANSWERS: "test-answers",
    START_TIME: "test-start-time",
    SUBMITTED: "test-submitted",
  }

  // Session Management
  static createSession(user: User, questions: Question[]): TestSession {
    const session: TestSession = {
      id: `${user.email}-${Date.now()}`,
      userId: user.email,
      userEmail: user.email,
      role: user.role,
      startTime: Date.now(),
      isCompleted: false,
      answers: {},
      currentQuestionIndex: 0,
    }

    this.saveSession(session)
    return session
  }

  static saveSession(session: TestSession): void {
    const sessions = this.getAllSessions()
    const existingIndex = sessions.findIndex((s) => s.id === session.id)

    if (existingIndex >= 0) {
      sessions[existingIndex] = session
    } else {
      sessions.push(session)
    }

    localStorage.setItem(this.STORAGE_KEYS.SESSIONS, JSON.stringify(sessions))
  }

  static getSession(userId: string): TestSession | null {
    const sessions = this.getAllSessions()
    return sessions.find((s) => s.userId === userId && !s.isCompleted) || null
  }

  static getAllSessions(): TestSession[] {
    const stored = localStorage.getItem(this.STORAGE_KEYS.SESSIONS)
    return stored ? JSON.parse(stored) : []
  }

  static completeSession(sessionId: string): void {
    const sessions = this.getAllSessions()
    const session = sessions.find((s) => s.id === sessionId)

    if (session) {
      session.isCompleted = true
      session.endTime = Date.now()
      this.saveSession(session)
    }
  }

  // Submission Management
  static createSubmission(
    user: User,
    questions: Question[],
    answers: Record<string, string>,
    timeTaken: number,
  ): TestSubmission {
    const score = this.calculateScore(questions, answers)
    const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0

    const submission: TestSubmission = {
      id: `${user.email}-${Date.now()}`,
      userId: user.email,
      userEmail: user.email,
      userName: user.name,
      role: user.role,
      answers,
      score,
      totalQuestions: questions.length,
      submittedAt: new Date().toISOString(),
      timeTaken,
      percentage,
    }

    this.saveSubmission(submission)
    return submission
  }

  static saveSubmission(submission: TestSubmission): void {
    const submissions = this.getAllSubmissions()
    submissions.push(submission)
    localStorage.setItem(this.STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions))
  }

  static getAllSubmissions(): TestSubmission[] {
    const stored = localStorage.getItem(this.STORAGE_KEYS.SUBMISSIONS)
    return stored ? JSON.parse(stored) : []
  }

  static getSubmissionsByRole(role: string): TestSubmission[] {
    return this.getAllSubmissions().filter((s) => s.role === role)
  }

  static getUserSubmission(userEmail: string): TestSubmission | null {
    const submissions = this.getAllSubmissions()
    return submissions.find((s) => s.userEmail === userEmail) || null
  }

  static isTestSubmitted(userEmail: string): boolean {
    return localStorage.getItem(this.STORAGE_KEYS.SUBMITTED) === userEmail
  }

  static markTestAsSubmitted(userEmail: string): void {
    localStorage.setItem(this.STORAGE_KEYS.SUBMITTED, userEmail)
  }

  // Answer Management
  static saveAnswers(userEmail: string, answers: Record<string, string>): void {
    localStorage.setItem(`${this.STORAGE_KEYS.USER_ANSWERS}-${userEmail}`, JSON.stringify(answers))
  }

  static getAnswers(userEmail: string): Record<string, string> {
    const stored = localStorage.getItem(`${this.STORAGE_KEYS.USER_ANSWERS}-${userEmail}`)
    return stored ? JSON.parse(stored) : {}
  }

  static clearAnswers(userEmail: string): void {
    localStorage.removeItem(`${this.STORAGE_KEYS.USER_ANSWERS}-${userEmail}`)
  }

  // Timer Management
  static saveStartTime(timestamp: number): void {
    localStorage.setItem(this.STORAGE_KEYS.START_TIME, timestamp.toString())
  }

  static getStartTime(): number | null {
    const stored = localStorage.getItem(this.STORAGE_KEYS.START_TIME)
    return stored ? Number.parseInt(stored) : null
  }

  static clearStartTime(): void {
    localStorage.removeItem(this.STORAGE_KEYS.START_TIME)
  }

  // Utility Methods
  static calculateScore(questions: Question[], answers: Record<string, string>): number {
    return questions.reduce((score, question) => {
      return answers[question.id] === question.correctAnswer ? score + 1 : score
    }, 0)
  }

  static getTestStatistics(): {
    totalSubmissions: number
    averageScore: number
    completionRate: number
    roleStats: Record<string, { count: number; averageScore: number }>
  } {
    const submissions = this.getAllSubmissions()
    const totalUsers = 5 // Based on credentials file

    const roleStats: Record<string, { count: number; averageScore: number }> = {}

    submissions.forEach((submission) => {
      if (!roleStats[submission.role]) {
        roleStats[submission.role] = { count: 0, averageScore: 0 }
      }
      roleStats[submission.role].count++
    })

    // Calculate average scores per role
    Object.keys(roleStats).forEach((role) => {
      const roleSubmissions = submissions.filter((s) => s.role === role)
      const totalScore = roleSubmissions.reduce((sum, s) => sum + s.percentage, 0)
      roleStats[role].averageScore = roleSubmissions.length > 0 ? totalScore / roleSubmissions.length : 0
    })

    const averageScore =
      submissions.length > 0 ? submissions.reduce((sum, s) => sum + s.percentage, 0) / submissions.length : 0

    return {
      totalSubmissions: submissions.length,
      averageScore,
      completionRate: (submissions.length / totalUsers) * 100,
      roleStats,
    }
  }

  static clearAllData(): void {
    Object.values(this.STORAGE_KEYS).forEach((key) => {
      if (key === this.STORAGE_KEYS.USER_ANSWERS) {
        // Clear all user answer keys
        const keys = Object.keys(localStorage)
        keys.forEach((k) => {
          if (k.startsWith(key)) {
            localStorage.removeItem(k)
          }
        })
      } else {
        localStorage.removeItem(key)
      }
    })
  }

  static exportData(): string {
    const data = {
      sessions: this.getAllSessions(),
      submissions: this.getAllSubmissions(),
      timestamp: new Date().toISOString(),
    }
    return JSON.stringify(data, null, 2)
  }

  static importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData)

      if (data.sessions) {
        localStorage.setItem(this.STORAGE_KEYS.SESSIONS, JSON.stringify(data.sessions))
      }

      if (data.submissions) {
        localStorage.setItem(this.STORAGE_KEYS.SUBMISSIONS, JSON.stringify(data.submissions))
      }

      return true
    } catch (error) {
      console.error("Failed to import data:", error)
      return false
    }
  }
}

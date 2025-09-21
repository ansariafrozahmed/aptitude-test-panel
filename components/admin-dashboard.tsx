"use client"
import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { LogOut, Users, FileText, Clock, CheckCircle, Eye } from "lucide-react"
import { users } from "@/data/credentials"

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

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const [submissions, setSubmissions] = useState<TestSubmission[]>([])
  const [selectedSubmission, setSelectedSubmission] = useState<TestSubmission | null>(null)

  useEffect(() => {
    // Load submissions from localStorage
    const loadSubmissions = () => {
      const stored = localStorage.getItem("test-submissions")
      if (stored) {
        setSubmissions(JSON.parse(stored))
      }
    }

    loadSubmissions()
    // Poll for new submissions every 5 seconds
    const interval = setInterval(loadSubmissions, 5000)
    return () => clearInterval(interval)
  }, [])

  const getStatusBadge = (submission: TestSubmission) => {
    const percentage = (submission.score / submission.totalQuestions) * 100
    if (percentage >= 80) {
      return <Badge className="bg-success text-success-foreground">Excellent</Badge>
    } else if (percentage >= 60) {
      return <Badge className="bg-warning text-warning-foreground">Good</Badge>
    } else {
      return <Badge variant="destructive">Needs Improvement</Badge>
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const getSubmissionsByRole = (role: string) => {
    return submissions.filter((sub) => sub.role === role)
  }

  const totalUsers = users.filter((u) => u.role !== "admin").length
  const completedTests = submissions.length
  const averageScore =
    submissions.length > 0
      ? submissions.reduce((acc, sub) => acc + (sub.score / sub.totalQuestions) * 100, 0) / submissions.length
      : 0

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {user?.name}</p>
            </div>
            <Button variant="outline" onClick={logout} className="gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalUsers}</div>
              <p className="text-xs text-muted-foreground">Registered test takers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Tests</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedTests}</div>
              <p className="text-xs text-muted-foreground">Out of {totalUsers} users</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageScore.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">Across all tests</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{((completedTests / totalUsers) * 100).toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">Tests completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Submissions Table */}
        <Card>
          <CardHeader>
            <CardTitle>Test Submissions</CardTitle>
            <CardDescription>View and analyze all user test submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All ({submissions.length})</TabsTrigger>
                <TabsTrigger value="javascript">JavaScript ({getSubmissionsByRole("javascript").length})</TabsTrigger>
                <TabsTrigger value="css">CSS ({getSubmissionsByRole("css").length})</TabsTrigger>
                <TabsTrigger value="html">HTML ({getSubmissionsByRole("html").length})</TabsTrigger>
                <TabsTrigger value="react">React ({getSubmissionsByRole("react").length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <SubmissionsTable submissions={submissions} onViewDetails={setSelectedSubmission} />
              </TabsContent>

              <TabsContent value="javascript" className="mt-6">
                <SubmissionsTable
                  submissions={getSubmissionsByRole("javascript")}
                  onViewDetails={setSelectedSubmission}
                />
              </TabsContent>

              <TabsContent value="css" className="mt-6">
                <SubmissionsTable submissions={getSubmissionsByRole("css")} onViewDetails={setSelectedSubmission} />
              </TabsContent>

              <TabsContent value="html" className="mt-6">
                <SubmissionsTable submissions={getSubmissionsByRole("html")} onViewDetails={setSelectedSubmission} />
              </TabsContent>

              <TabsContent value="react" className="mt-6">
                <SubmissionsTable submissions={getSubmissionsByRole("react")} onViewDetails={setSelectedSubmission} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Submission Details Dialog */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Test Submission Details</DialogTitle>
            <DialogDescription>
              {selectedSubmission && `${selectedSubmission.userName} - ${selectedSubmission.role.toUpperCase()} Test`}
            </DialogDescription>
          </DialogHeader>
          {selectedSubmission && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Test Information</h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Score:</strong> {selectedSubmission.score}/{selectedSubmission.totalQuestions} (
                        {((selectedSubmission.score / selectedSubmission.totalQuestions) * 100).toFixed(1)}%)
                      </p>
                      <p>
                        <strong>Time Taken:</strong> {formatTime(selectedSubmission.timeTaken)}
                      </p>
                      <p>
                        <strong>Submitted:</strong> {formatDate(selectedSubmission.submittedAt)}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">User Information</h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Name:</strong> {selectedSubmission.userName}
                      </p>
                      <p>
                        <strong>Email:</strong> {selectedSubmission.userEmail}
                      </p>
                      <p>
                        <strong>Role:</strong> {selectedSubmission.role.toUpperCase()}
                      </p>
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-4">Answers</h4>
                  <div className="space-y-3">
                    {Object.entries(selectedSubmission.answers).map(([questionId, answer], index) => (
                      <div key={questionId} className="p-3 border border-border rounded-lg">
                        <p className="font-medium mb-2">Question {index + 1}</p>
                        <p className="text-sm text-muted-foreground mb-2">Answer: {answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

interface SubmissionsTableProps {
  submissions: TestSubmission[]
  onViewDetails: (submission: TestSubmission) => void
}

function SubmissionsTable({ submissions, onViewDetails }: SubmissionsTableProps) {
  const getStatusBadge = (submission: TestSubmission) => {
    const percentage = (submission.score / submission.totalQuestions) * 100
    if (percentage >= 80) {
      return <Badge className="bg-success text-success-foreground">Excellent</Badge>
    } else if (percentage >= 60) {
      return <Badge className="bg-warning text-warning-foreground">Good</Badge>
    } else {
      return <Badge variant="destructive">Needs Improvement</Badge>
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  if (submissions.length === 0) {
    return (
      <div className="text-center py-8">
        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No submissions yet</h3>
        <p className="text-muted-foreground">Test submissions will appear here once users complete their tests.</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Score</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Time Taken</TableHead>
            <TableHead>Submitted</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {submissions.map((submission) => (
            <TableRow key={`${submission.userId}-${submission.submittedAt}`}>
              <TableCell>
                <div>
                  <p className="font-medium">{submission.userName}</p>
                  <p className="text-sm text-muted-foreground">{submission.userEmail}</p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{submission.role.toUpperCase()}</Badge>
              </TableCell>
              <TableCell>
                <div>
                  <p className="font-medium">
                    {submission.score}/{submission.totalQuestions}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {((submission.score / submission.totalQuestions) * 100).toFixed(1)}%
                  </p>
                </div>
              </TableCell>
              <TableCell>{getStatusBadge(submission)}</TableCell>
              <TableCell>{formatTime(submission.timeTaken)}</TableCell>
              <TableCell>{formatDate(submission.submittedAt)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" onClick={() => onViewDetails(submission)} className="gap-2">
                  <Eye className="h-4 w-4" />
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

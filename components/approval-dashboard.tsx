"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle, XCircle, Clock, User, Calendar, FileText } from "lucide-react"
import type { LeaveRequest, Employee } from "@/lib/types"

interface ApprovalDashboardProps {
  refreshTrigger?: number
  onRequestProcessed?: () => void
}

export function ApprovalDashboard({ refreshTrigger, onRequestProcessed }: ApprovalDashboardProps) {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [processingRequest, setProcessingRequest] = useState<string | null>(null)
  const { toast } = useToast()

  const fetchData = async () => {
    try {
      // Fetch leave requests
      const requestsResponse = await fetch("/api/leave/requests")
      const requestsResult = await requestsResponse.json()

      // Fetch employees
      const employeesResponse = await fetch("/api/employees")
      const employeesResult = await employeesResponse.json()

      if (requestsResult.success && employeesResult.success) {
        setLeaveRequests(requestsResult.data || [])
        setEmployees(employeesResult.data || [])
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch data",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch data",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [refreshTrigger])

  const getEmployeeName = (employeeId: string) => {
    const employee = employees.find((emp) => emp.id === employeeId)
    return employee ? employee.name : "Unknown Employee"
  }

  const getEmployeeDepartment = (employeeId: string) => {
    const employee = employees.find((emp) => emp.id === employeeId)
    return employee ? employee.department : "Unknown Department"
  }

  const handleApprove = async (requestId: string) => {
    setProcessingRequest(requestId)
    try {
      const response = await fetch(`/api/leave/${requestId}/approve`, {
        method: "POST",
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Request Approved",
          description: "Leave request has been approved successfully.",
        })

        // Refresh data
        await fetchData()

        // Notify parent component
        if (onRequestProcessed) {
          onRequestProcessed()
        }
      } else {
        toast({
          title: "Approval Failed",
          description: result.error || "Failed to approve leave request",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve leave request",
        variant: "destructive",
      })
    } finally {
      setProcessingRequest(null)
    }
  }

  const handleReject = async (requestId: string) => {
    setProcessingRequest(requestId)
    try {
      const response = await fetch(`/api/leave/${requestId}/reject`, {
        method: "POST",
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Request Rejected",
          description: "Leave request has been rejected.",
        })

        // Refresh data
        await fetchData()

        // Notify parent component
        if (onRequestProcessed) {
          onRequestProcessed()
        }
      } else {
        toast({
          title: "Rejection Failed",
          description: result.error || "Failed to reject leave request",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject leave request",
        variant: "destructive",
      })
    } finally {
      setProcessingRequest(null)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const pendingRequests = leaveRequests.filter((request) => request.status === "pending")
  const processedRequests = leaveRequests.filter((request) => request.status !== "pending")

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-muted-foreground">Loading approval dashboard...</div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-secondary mr-3" />
            <div>
              <p className="text-2xl font-bold">{pendingRequests.length}</p>
              <p className="text-sm text-muted-foreground">Pending Requests</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{leaveRequests.filter((req) => req.status === "approved").length}</p>
              <p className="text-sm text-muted-foreground">Approved</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <XCircle className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{leaveRequests.filter((req) => req.status === "rejected").length}</p>
              <p className="text-sm text-muted-foreground">Rejected</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Pending Approvals</CardTitle>
          <CardDescription>Review and approve or reject leave requests.</CardDescription>
        </CardHeader>
        <CardContent>
          {pendingRequests.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No pending requests. All caught up!</div>
          ) : (
            <div className="space-y-4">
              {pendingRequests.map((request) => (
                <div key={request.id} className="p-4 border rounded-lg bg-card">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3">
                      <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <h3 className="font-medium text-card-foreground">{getEmployeeName(request.employeeId)}</h3>
                        <p className="text-sm text-muted-foreground">{getEmployeeDepartment(request.employeeId)}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Pending</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {formatDate(request.startDate)} - {formatDate(request.endDate)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{request.daysRequested} days</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 mb-4">
                    <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Reason:</p>
                      <p className="text-sm text-muted-foreground">{request.reason}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <p className="text-xs text-muted-foreground">Applied on {formatDate(request.appliedAt)}</p>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReject(request.id)}
                        disabled={processingRequest === request.id}
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        {processingRequest === request.id ? "Processing..." : "Reject"}
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleApprove(request.id)}
                        disabled={processingRequest === request.id}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {processingRequest === request.id ? "Processing..." : "Approve"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Processed Requests */}
      {processedRequests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Recently Processed</CardTitle>
            <CardDescription>Recently approved or rejected leave requests.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {processedRequests.slice(0, 5).map((request) => (
                <div key={request.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div>
                      <p className="font-medium text-sm">{getEmployeeName(request.employeeId)}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(request.startDate)} - {formatDate(request.endDate)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={request.status === "approved" ? "default" : "destructive"} className="text-xs">
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import type { LeaveRequest, Employee } from "@/lib/types"

interface LeaveRequestsListProps {
  refreshTrigger?: number
}

export function LeaveRequestsList({ refreshTrigger }: LeaveRequestsListProps) {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [selectedEmployee, setSelectedEmployee] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(true)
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
          description: "Failed to fetch leave requests",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch leave requests",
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

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "approved":
        return "default"
      case "rejected":
        return "destructive"
      case "pending":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const filteredRequests =
    selectedEmployee === "all"
      ? leaveRequests
      : leaveRequests.filter((request) => request.employeeId === selectedEmployee)

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-muted-foreground">Loading leave requests...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Leave Requests</CardTitle>
        <CardDescription>View and filter leave requests by employee.</CardDescription>

        <div className="pt-4">
          <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue placeholder="Filter by employee" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Employees</SelectItem>
              {employees.map((employee) => (
                <SelectItem key={employee.id} value={employee.id}>
                  {employee.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {filteredRequests.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            {selectedEmployee === "all"
              ? "No leave requests found. Submit your first request to get started."
              : "No leave requests found for the selected employee."}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <div key={request.id} className="p-4 border rounded-lg bg-card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-card-foreground">{getEmployeeName(request.employeeId)}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(request.startDate)} - {formatDate(request.endDate)}
                    </p>
                  </div>
                  <Badge variant={getStatusBadgeVariant(request.status)}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Reason: </span>
                    <span className="text-muted-foreground">{request.reason}</span>
                  </div>
                  <div>
                    <span className="font-medium">Days Requested: </span>
                    <span className="text-muted-foreground">{request.daysRequested}</span>
                  </div>
                  <div>
                    <span className="font-medium">Applied: </span>
                    <span className="text-muted-foreground">{formatDate(request.appliedAt)}</span>
                  </div>
                  {request.reviewedAt && (
                    <div>
                      <span className="font-medium">Reviewed: </span>
                      <span className="text-muted-foreground">
                        {formatDate(request.reviewedAt)} by {request.reviewedBy}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AddEmployeeForm } from "@/components/add-employee-form"
import { EmployeeList } from "@/components/employee-list"
import { LeaveRequestForm } from "@/components/leave-request-form"
import { LeaveRequestsList } from "@/components/leave-requests-list"
import { ApprovalDashboard } from "@/components/approval-dashboard"
import type { Employee, LeaveRequest } from "@/lib/types"

export default function HomePage() {
  const [employeeRefreshTrigger, setEmployeeRefreshTrigger] = useState(0)
  const [leaveRefreshTrigger, setLeaveRefreshTrigger] = useState(0)
  const [approvalRefreshTrigger, setApprovalRefreshTrigger] = useState(0)

  const handleEmployeeAdded = (employee: Employee) => {
    setEmployeeRefreshTrigger((prev) => prev + 1)
  }

  const handleLeaveRequestSubmitted = (request: LeaveRequest) => {
    setLeaveRefreshTrigger((prev) => prev + 1)
    setApprovalRefreshTrigger((prev) => prev + 1)
  }

  const handleRequestProcessed = () => {
    setLeaveRefreshTrigger((prev) => prev + 1)
    setEmployeeRefreshTrigger((prev) => prev + 1)
    setApprovalRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Leave Management System</h1>
          <p className="text-muted-foreground">Manage employee information and track leave requests efficiently.</p>
        </div>

        <Tabs defaultValue="employees" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="employees">Employee Management</TabsTrigger>
            <TabsTrigger value="leave">Leave Requests</TabsTrigger>
            <TabsTrigger value="approval">Approval Dashboard</TabsTrigger>
          </TabsList>

          <TabsContent value="employees" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <AddEmployeeForm onEmployeeAdded={handleEmployeeAdded} />
              </div>
              <div>
                <EmployeeList refreshTrigger={employeeRefreshTrigger} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="leave" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <LeaveRequestForm onRequestSubmitted={handleLeaveRequestSubmitted} />
              </div>
              <div>
                <LeaveRequestsList refreshTrigger={leaveRefreshTrigger} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="approval" className="space-y-8">
            <ApprovalDashboard refreshTrigger={approvalRefreshTrigger} onRequestProcessed={handleRequestProcessed} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

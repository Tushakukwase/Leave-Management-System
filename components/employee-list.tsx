"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import type { Employee } from "@/lib/types"

interface EmployeeListProps {
  refreshTrigger?: number
}

export function EmployeeList({ refreshTrigger }: EmployeeListProps) {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadingBalance, setLoadingBalance] = useState<string | null>(null)
  const { toast } = useToast()

  const fetchEmployees = async () => {
    try {
      const response = await fetch("/api/employees")
      const result = await response.json()

      if (result.success) {
        setEmployees(result.data || [])
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch employees",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch employees",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const checkLeaveBalance = async (employeeId: string) => {
    setLoadingBalance(employeeId)
    try {
      const response = await fetch(`/api/employees/${employeeId}/leave-balance`)
      const result = await response.json()

      if (result.success) {
        toast({
          title: "Leave Balance",
          description: `Current balance: ${result.data.leaveBalance} days`,
        })
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to fetch leave balance",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch leave balance",
        variant: "destructive",
      })
    } finally {
      setLoadingBalance(null)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [refreshTrigger])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-muted-foreground">Loading employees...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Employee Directory</CardTitle>
        <CardDescription>View all employees and their current leave balances.</CardDescription>
      </CardHeader>
      <CardContent>
        {employees.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No employees found. Add your first employee to get started.
          </div>
        ) : (
          <div className="space-y-4">
            {employees.map((employee) => (
              <div key={employee.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-card-foreground">{employee.name}</h3>
                    <Badge variant="secondary">{employee.department}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Email: {employee.email}</p>
                    <p>Start Date: {formatDate(employee.startDate)}</p>
                    <p>Leave Balance: {employee.leaveBalance} days</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => checkLeaveBalance(employee.id)}
                    disabled={loadingBalance === employee.id}
                  >
                    {loadingBalance === employee.id ? "Checking..." : "Check Balance"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import type { Employee, LeaveRequest } from "@/lib/types"

interface LeaveRequestFormProps {
  onRequestSubmitted?: (request: LeaveRequest) => void
}

export function LeaveRequestForm({ onRequestSubmitted }: LeaveRequestFormProps) {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(true)
  const [formData, setFormData] = useState({
    employeeId: "",
    startDate: "",
    endDate: "",
    reason: "",
  })
  const { toast } = useToast()

  // Fetch employees for the dropdown
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("/api/employees")
        const result = await response.json()
        if (result.success) {
          setEmployees(result.data || [])
        }
      } catch (error) {
        console.error("Failed to fetch employees:", error)
      } finally {
        setIsLoadingEmployees(false)
      }
    }

    fetchEmployees()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/leave/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        const selectedEmployee = employees.find((emp) => emp.id === formData.employeeId)
        toast({
          title: "Leave Request Submitted",
          description: `Leave request for ${selectedEmployee?.name} has been submitted successfully.`,
        })

        // Reset form
        setFormData({
          employeeId: "",
          startDate: "",
          endDate: "",
          reason: "",
        })

        // Notify parent component
        if (onRequestSubmitted && result.data) {
          onRequestSubmitted(result.data)
        }
      } else {
        toast({
          title: "Request Failed",
          description: result.error || "Failed to submit leave request",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit leave request. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      employeeId: value,
    }))
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Request Leave</CardTitle>
        <CardDescription>Submit a new leave request for approval.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="employee">Employee</Label>
            <Select value={formData.employeeId} onValueChange={handleSelectChange} disabled={isLoadingEmployees}>
              <SelectTrigger>
                <SelectValue placeholder={isLoadingEmployees ? "Loading employees..." : "Select an employee"} />
              </SelectTrigger>
              <SelectContent>
                {employees.map((employee) => (
                  <SelectItem key={employee.id} value={employee.id}>
                    {employee.name} - {employee.department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                name="startDate"
                type="date"
                value={formData.startDate}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Leave</Label>
            <Textarea
              id="reason"
              name="reason"
              placeholder="Please provide a reason for your leave request..."
              value={formData.reason}
              onChange={handleInputChange}
              required
              rows={3}
            />
          </div>

          <Button type="submit" disabled={isLoading || !formData.employeeId} className="w-full">
            {isLoading ? "Submitting Request..." : "Submit Leave Request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

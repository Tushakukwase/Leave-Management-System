import { dataStore } from "../data-store"

export function calculateDaysBetween(startDate: string, endDate: string): number {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1 // Include both start and end dates
  return diffDays
}

export function validateLeaveRequest(employeeId: string, startDate: string, endDate: string): string | null {
  const employee = dataStore.getEmployeeById(employeeId)

  if (!employee) {
    return "Employee not found"
  }

  const start = new Date(startDate)
  const end = new Date(endDate)
  const employeeStart = new Date(employee.startDate)
  const today = new Date()

  // Check if start date is before employee's start date
  if (start < employeeStart) {
    return "Cannot request leave before employment start date"
  }

  // Check if end date is before start date
  if (end < start) {
    return "End date cannot be before start date"
  }

  // Calculate days requested
  const daysRequested = calculateDaysBetween(startDate, endDate)

  // Check if employee has enough leave balance
  if (daysRequested > employee.leaveBalance) {
    return `Insufficient leave balance. Requested: ${daysRequested} days, Available: ${employee.leaveBalance} days`
  }

  // Check for overlapping approved leave requests
  const existingRequests = dataStore.getLeaveRequestsByEmployee(employeeId)
  const approvedRequests = existingRequests.filter((req) => req.status === "approved")

  for (const request of approvedRequests) {
    const existingStart = new Date(request.startDate)
    const existingEnd = new Date(request.endDate)

    // Check for overlap
    if (start <= existingEnd && end >= existingStart) {
      return "Leave request overlaps with existing approved leave"
    }
  }

  return null // No validation errors
}

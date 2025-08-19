// Data models for the leave management system
export interface Employee {
  id: string
  name: string
  email: string
  department: string
  startDate: string
  leaveBalance: number
  createdAt: string
}

export interface LeaveRequest {
  id: string
  employeeId: string
  startDate: string
  endDate: string
  reason: string
  status: "pending" | "approved" | "rejected"
  appliedAt: string
  reviewedAt?: string
  reviewedBy?: string
  daysRequested: number
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

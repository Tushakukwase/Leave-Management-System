import { type NextRequest, NextResponse } from "next/server"
import type { LeaveRequest, ApiResponse } from "@/lib/types"
import { dataStore } from "@/lib/data-store"
import { validateLeaveRequest, calculateDaysBetween } from "@/lib/utils/leave-calculations"

// POST /api/leave/apply - Apply for leave
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeId, startDate, endDate, reason } = body

    // Validation
    if (!employeeId || !startDate || !endDate || !reason) {
      const response: ApiResponse = {
        success: false,
        error: "Missing required fields: employeeId, startDate, endDate, reason",
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Validate leave request
    const validationError = validateLeaveRequest(employeeId, startDate, endDate)
    if (validationError) {
      const response: ApiResponse = {
        success: false,
        error: validationError,
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Calculate days requested
    const daysRequested = calculateDaysBetween(startDate, endDate)

    // Create leave request
    const newLeaveRequest: LeaveRequest = {
      id: `leave_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      employeeId,
      startDate,
      endDate,
      reason,
      status: "pending",
      appliedAt: new Date().toISOString(),
      daysRequested,
    }

    const leaveRequest = dataStore.addLeaveRequest(newLeaveRequest)

    const response: ApiResponse<LeaveRequest> = {
      success: true,
      data: leaveRequest,
    }
    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Failed to apply for leave",
    }
    return NextResponse.json(response, { status: 500 })
  }
}

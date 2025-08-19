import { NextResponse } from "next/server"
import type { LeaveRequest, ApiResponse } from "@/lib/types"
import { dataStore } from "@/lib/data-store"

// GET /api/leave/requests - Get all leave requests
export async function GET() {
  try {
    const requests = dataStore.getLeaveRequests()
    const response: ApiResponse<LeaveRequest[]> = {
      success: true,
      data: requests,
    }
    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Failed to fetch leave requests",
    }
    return NextResponse.json(response, { status: 500 })
  }
}

import { type NextRequest, NextResponse } from "next/server"
import type { ApiResponse } from "@/lib/types"
import { dataStore } from "@/lib/data-store"

// POST /api/leave/[id]/reject - Reject leave request
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const leaveRequest = dataStore.getLeaveRequestById(params.id)

    if (!leaveRequest) {
      const response: ApiResponse = {
        success: false,
        error: "Leave request not found",
      }
      return NextResponse.json(response, { status: 404 })
    }

    if (leaveRequest.status !== "pending") {
      const response: ApiResponse = {
        success: false,
        error: "Leave request has already been processed",
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Update leave request status
    const updatedRequest = dataStore.updateLeaveRequest(params.id, {
      status: "rejected",
      reviewedAt: new Date().toISOString(),
      reviewedBy: "HR", // In a real app, this would be the current user
    })

    const response: ApiResponse = {
      success: true,
      data: updatedRequest,
    }
    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Failed to reject leave request",
    }
    return NextResponse.json(response, { status: 500 })
  }
}

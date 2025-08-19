import { type NextRequest, NextResponse } from "next/server"
import type { ApiResponse } from "@/lib/types"
import { dataStore } from "@/lib/data-store"

// GET /api/employees/[id]/leave-balance - Get employee's leave balance
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const employee = dataStore.getEmployeeById(params.id)

    if (!employee) {
      const response: ApiResponse = {
        success: false,
        error: "Employee not found",
      }
      return NextResponse.json(response, { status: 404 })
    }

    const response: ApiResponse<{ leaveBalance: number }> = {
      success: true,
      data: { leaveBalance: employee.leaveBalance },
    }
    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Failed to fetch leave balance",
    }
    return NextResponse.json(response, { status: 500 })
  }
}

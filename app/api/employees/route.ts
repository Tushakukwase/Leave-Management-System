import { type NextRequest, NextResponse } from "next/server"
import type { Employee, ApiResponse } from "@/lib/types"
import { dataStore } from "@/lib/data-store"

// GET /api/employees - Get all employees
export async function GET() {
  try {
    const employees = dataStore.getEmployees()
    const response: ApiResponse<Employee[]> = {
      success: true,
      data: employees,
    }
    return NextResponse.json(response)
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Failed to fetch employees",
    }
    return NextResponse.json(response, { status: 500 })
  }
}

// POST /api/employees - Add new employee
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, department, startDate } = body

    // Validation
    if (!name || !email || !department || !startDate) {
      const response: ApiResponse = {
        success: false,
        error: "Missing required fields: name, email, department, startDate",
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Create new employee
    const newEmployee: Employee = {
      id: `emp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      department,
      startDate,
      leaveBalance: 30, // Default 30 days
      createdAt: new Date().toISOString(),
    }

    const employee = dataStore.addEmployee(newEmployee)

    const response: ApiResponse<Employee> = {
      success: true,
      data: employee,
    }
    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Failed to create employee",
    }
    return NextResponse.json(response, { status: 500 })
  }
}

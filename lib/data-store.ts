// In-memory data store (replace with database in production)
import type { Employee, LeaveRequest } from "./types"

// Mock data storage
const employees: Employee[] = []
const leaveRequests: LeaveRequest[] = []

export const dataStore = {
  // Employee operations
  getEmployees: () => employees,
  getEmployeeById: (id: string) => employees.find((emp) => emp.id === id),
  addEmployee: (employee: Employee) => {
    employees.push(employee)
    return employee
  },

  // Leave request operations
  getLeaveRequests: () => leaveRequests,
  getLeaveRequestById: (id: string) => leaveRequests.find((req) => req.id === id),
  getLeaveRequestsByEmployee: (employeeId: string) => leaveRequests.filter((req) => req.employeeId === employeeId),
  addLeaveRequest: (request: LeaveRequest) => {
    leaveRequests.push(request)
    return request
  },
  updateLeaveRequest: (id: string, updates: Partial<LeaveRequest>) => {
    const index = leaveRequests.findIndex((req) => req.id === id)
    if (index !== -1) {
      leaveRequests[index] = { ...leaveRequests[index], ...updates }
      return leaveRequests[index]
    }
    return null
  },
  updateEmployee: (id: string, updates: Partial<Employee>) => {
    const index = employees.findIndex((emp) => emp.id === id)
    if (index !== -1) {
      employees[index] = { ...employees[index], ...updates }
      return employees[index]
    }
    return null
  },
}

// Sample Data Seeding Script
// Run this script to populate the database with sample employees and leave requests

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DATABASE_NAME = "leave_management"

const sampleEmployees = [
  {
    id: "emp_001",
    name: "John Doe",
    email: "john.doe@company.com",
    department: "Engineering",
    startDate: "2023-01-15",
    leaveBalance: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: "emp_002",
    name: "Jane Smith",
    email: "jane.smith@company.com",
    department: "Marketing",
    startDate: "2023-03-01",
    leaveBalance: 30,
    createdAt: new Date().toISOString(),
  },
  {
    id: "emp_003",
    name: "Mike Johnson",
    email: "mike.johnson@company.com",
    department: "Sales",
    startDate: "2023-02-10",
    leaveBalance: 20,
    createdAt: new Date().toISOString(),
  },
  {
    id: "emp_004",
    name: "Sarah Wilson",
    email: "sarah.wilson@company.com",
    department: "HR",
    startDate: "2022-11-20",
    leaveBalance: 28,
    createdAt: new Date().toISOString(),
  },
]

const sampleLeaveRequests = [
  {
    id: "leave_001",
    employeeId: "emp_001",
    startDate: "2024-03-15",
    endDate: "2024-03-20",
    reason: "Family vacation",
    status: "pending",
    appliedAt: new Date().toISOString(),
    daysRequested: 6,
  },
  {
    id: "leave_002",
    employeeId: "emp_002",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    reason: "Medical appointment",
    status: "approved",
    appliedAt: "2024-01-25T10:00:00.000Z",
    reviewedAt: "2024-01-26T14:30:00.000Z",
    reviewedBy: "HR Manager",
    daysRequested: 3,
  },
  {
    id: "leave_003",
    employeeId: "emp_003",
    startDate: "2024-04-01",
    endDate: "2024-04-05",
    reason: "Personal time off",
    status: "rejected",
    appliedAt: "2024-01-20T09:15:00.000Z",
    reviewedAt: "2024-01-22T11:45:00.000Z",
    reviewedBy: "HR Manager",
    daysRequested: 5,
  },
]

async function seedDatabase() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db(DATABASE_NAME)

    // Clear existing data
    await db.collection("employees").deleteMany({})
    await db.collection("leave_requests").deleteMany({})
    console.log("Cleared existing data")

    // Insert sample employees
    await db.collection("employees").insertMany(sampleEmployees)
    console.log(`Inserted ${sampleEmployees.length} sample employees`)

    // Insert sample leave requests
    await db.collection("leave_requests").insertMany(sampleLeaveRequests)
    console.log(`Inserted ${sampleLeaveRequests.length} sample leave requests`)

    console.log("Sample data seeded successfully!")
  } catch (error) {
    console.error("Database seeding failed:", error)
  } finally {
    await client.close()
  }
}

seedDatabase()

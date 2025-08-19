// Database connection and operations for MongoDB
// This would replace the in-memory data store in a production environment

import { MongoClient, type Db } from "mongodb"
import type { Employee, LeaveRequest } from "./types"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DATABASE_NAME = "leave_management"

let client: MongoClient | null = null
let db: Db | null = null

export async function connectToDatabase() {
  if (db) {
    return db
  }

  try {
    client = new MongoClient(MONGODB_URI)
    await client.connect()
    db = client.db(DATABASE_NAME)
    console.log("Connected to MongoDB")
    return db
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error)
    throw error
  }
}

export async function closeDatabaseConnection() {
  if (client) {
    await client.close()
    client = null
    db = null
  }
}

// Employee database operations
export const employeeDb = {
  async getAll(): Promise<Employee[]> {
    const database = await connectToDatabase()
    return await database.collection("employees").find({}).toArray()
  },

  async getById(id: string): Promise<Employee | null> {
    const database = await connectToDatabase()
    return await database.collection("employees").findOne({ id })
  },

  async create(employee: Employee): Promise<Employee> {
    const database = await connectToDatabase()
    await database.collection("employees").insertOne(employee)
    return employee
  },

  async update(id: string, updates: Partial<Employee>): Promise<Employee | null> {
    const database = await connectToDatabase()
    const result = await database
      .collection("employees")
      .findOneAndUpdate({ id }, { $set: updates }, { returnDocument: "after" })
    return result.value
  },

  async delete(id: string): Promise<boolean> {
    const database = await connectToDatabase()
    const result = await database.collection("employees").deleteOne({ id })
    return result.deletedCount > 0
  },
}

// Leave request database operations
export const leaveRequestDb = {
  async getAll(): Promise<LeaveRequest[]> {
    const database = await connectToDatabase()
    return await database.collection("leave_requests").find({}).toArray()
  },

  async getById(id: string): Promise<LeaveRequest | null> {
    const database = await connectToDatabase()
    return await database.collection("leave_requests").findOne({ id })
  },

  async getByEmployeeId(employeeId: string): Promise<LeaveRequest[]> {
    const database = await connectToDatabase()
    return await database.collection("leave_requests").find({ employeeId }).toArray()
  },

  async create(request: LeaveRequest): Promise<LeaveRequest> {
    const database = await connectToDatabase()
    await database.collection("leave_requests").insertOne(request)
    return request
  },

  async update(id: string, updates: Partial<LeaveRequest>): Promise<LeaveRequest | null> {
    const database = await connectToDatabase()
    const result = await database
      .collection("leave_requests")
      .findOneAndUpdate({ id }, { $set: updates }, { returnDocument: "after" })
    return result.value
  },

  async delete(id: string): Promise<boolean> {
    const database = await connectToDatabase()
    const result = await database.collection("leave_requests").deleteOne({ id })
    return result.deletedCount > 0
  },
}

// MongoDB Database Setup Script
// Run this script to create the necessary collections and indexes

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DATABASE_NAME = "leave_management"

async function setupDatabase() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db(DATABASE_NAME)

    // Create employees collection
    const employeesCollection = db.collection("employees")
    await employeesCollection.createIndex({ email: 1 }, { unique: true })
    await employeesCollection.createIndex({ id: 1 }, { unique: true })
    console.log("Created employees collection with indexes")

    // Create leave_requests collection
    const leaveRequestsCollection = db.collection("leave_requests")
    await leaveRequestsCollection.createIndex({ id: 1 }, { unique: true })
    await leaveRequestsCollection.createIndex({ employeeId: 1 })
    await leaveRequestsCollection.createIndex({ status: 1 })
    await leaveRequestsCollection.createIndex({ startDate: 1, endDate: 1 })
    console.log("Created leave_requests collection with indexes")

    console.log("Database setup completed successfully!")
  } catch (error) {
    console.error("Database setup failed:", error)
  } finally {
    await client.close()
  }
}

setupDatabase()

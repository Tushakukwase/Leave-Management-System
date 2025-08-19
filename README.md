# Leave Management System

A comprehensive leave management system built with Next.js, featuring employee management, leave request submission, and approval workflows.

## Features

- **Employee Management**: Add and manage employee information
- **Leave Requests**: Submit and track leave requests
- **Approval Workflow**: Review, approve, or reject leave requests
- **Leave Balance Tracking**: Automatic calculation of remaining leave days
- **Validation**: Smart validation to prevent conflicts and errors

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (for production) or use the in-memory store for development

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up environment variables (optional for MongoDB):
   \`\`\`bash
   MONGODB_URI=mongodb://localhost:27017
   \`\`\`

4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Database Setup (Optional)

The system works with an in-memory data store by default. For production use with MongoDB:

1. **Setup Database Collections**:
   \`\`\`bash
   node scripts/setup-database.js
   \`\`\`

2. **Seed Sample Data**:
   \`\`\`bash
   node scripts/seed-sample-data.js
   \`\`\`

3. **Update API Routes**: Replace the in-memory data store imports with the database operations from `lib/database.ts`

## System Architecture

### API Endpoints

- `POST /api/employees` - Add new employee
- `GET /api/employees` - Get all employees
- `GET /api/employees/[id]/leave-balance` - Get employee leave balance
- `POST /api/leave/apply` - Submit leave request
- `GET /api/leave/requests` - Get all leave requests
- `POST /api/leave/[id]/approve` - Approve leave request
- `POST /api/leave/[id]/reject` - Reject leave request

### Data Models

#### Employee
\`\`\`typescript
{
  id: string
  name: string
  email: string
  department: string
  startDate: string
  leaveBalance: number
  createdAt: string
}
\`\`\`

#### Leave Request
\`\`\`typescript
{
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
\`\`\`

## Usage

### Adding Employees

1. Navigate to the "Employee Management" tab
2. Fill out the employee form with required information
3. New employees automatically receive 30 days of leave balance

### Requesting Leave

1. Go to the "Leave Requests" tab
2. Select an employee from the dropdown
3. Choose start and end dates
4. Provide a reason for the leave
5. Submit the request (status will be "Pending")

### Approving Requests

1. Access the "Approval Dashboard" tab
2. Review pending requests with employee details
3. Click "Approve" to grant the leave (deducts from balance)
4. Click "Reject" to deny the request (no balance change)

## Validation Rules

The system prevents these scenarios:
- Requesting leave before employment start date
- Requesting more days than available balance
- Overlapping with existing approved leave
- End date before start date
- Invalid employee IDs

## Technology Stack

- **Frontend**: Next.js, React, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB (optional, in-memory store included)
- **Validation**: Custom business logic validation

## Production Deployment

1. Set up MongoDB database
2. Run database setup scripts
3. Update environment variables
4. Replace in-memory store with database operations
5. Deploy to your preferred platform (Vercel recommended)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

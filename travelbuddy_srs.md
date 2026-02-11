# TravelBuddy - Software Requirements Specification

## 1. Introduction

### 1.1 Purpose
TravelBuddy is a full-stack travel companion application that connects travelers with similar interests and facilitates trip planning and communication.

### 1.2 Scope
The application provides a platform for travelers to create, discover, and join trips with other travelers who share similar interests and travel styles.

### 1.3 Definitions, Acronyms, and Abbreviations
- API: Application Programming Interface
- UI: User Interface
- UX: User Experience
- JWT: JSON Web Token
- MongoDB: Document-oriented database

### 1.4 References
- TravelBuddy Documentation
- RESTful API Design Guidelines
- React Framework Documentation
- Node.js Documentation

### 1.5 Overview
The document describes the functional and non-functional requirements for the TravelBuddy application, including its features, architecture, and technical specifications.

## 2. Overall Description

### 2.1 Product Perspective
TravelBuddy is a full-stack web application consisting of:
- Frontend: React with TypeScript
- Backend: Node.js with Express.js
- Database: MongoDB
- Authentication: JWT-based authentication

### 2.2 Product Functions
The application provides the following core functionalities:
- User registration and authentication
- Trip creation and management
- Messaging system between users
- Trip matching algorithm
- Admin dashboard for system management

### 2.3 User Classes and Characteristics
- Travelers: Regular users who create and join trips
- Administrators: System administrators with elevated privileges

### 2.4 Operating Environment
- Web browsers (Chrome, Firefox, Safari, Edge)
- Node.js runtime environment
- MongoDB database server

### 2.5 Design and Implementation Constraints
- Must support responsive design for mobile devices
- Must implement secure authentication
- Must follow RESTful API principles
- Must comply with data privacy regulations

## 3. Specific Requirements

### 3.1 Functional Requirements

#### 3.1.1 Authentication & User Management
- Users can register with name, email, password, budget, interests, and travel style
- Users can log in with email and password
- JWT-based authentication for secure sessions
- User profile management
- Role-based access control (admin/traveler)

#### 3.1.2 Trip Management
- Create trips with destination, dates, budget, description, and travel style
- View all active trips
- View specific trip details
- Update trip information
- Delete trips
- Join trips as attendee
- Trip status management (active, completed, cancelled)

#### 3.1.3 Messaging System
- Send real-time messages between users
- View conversation threads
- Mark messages as read
- Track unread message counts
- Message history

#### 3.1.4 User Analytics & Notifications
- Track user activity
- Send notifications for trip updates, messages, and matches
- Manage notification settings
- Trust score and verification management

#### 3.1.5 Admin Dashboard & Analytics
- Admin-only dashboard with system overview
- User management (verify, promote, ban)
- Trip and message moderation
- Comprehensive analytics reporting

#### 3.1.6 Advanced Features
- Trip matching algorithm based on interests and travel style
- Search and discovery functionality
- Notification system
- Comprehensive API endpoints

### 3.2 Non-Functional Requirements

#### 3.2.1 Performance Requirements
- API response time under 2 seconds
- Support for concurrent users up to 1000
- Database query optimization

#### 3.2.2 Security Requirements
- Password encryption using bcrypt
- JWT token security
- Input validation and sanitization
- Role-based access control

#### 3.2.3 Usability Requirements
- Responsive design for all device sizes
- Intuitive navigation
- Clear visual hierarchy
- Accessible UI components

#### 3.2.4 Reliability Requirements
- 99.9% uptime
- Error handling and logging
- Data backup procedures
- Graceful degradation

#### 3.2.5 Compatibility Requirements
- Cross-browser compatibility
- Mobile-responsive design
- Modern web standards compliance

## 4. External Interface Requirements

### 4.1 User Interfaces
- Web-based user interface built with React
- Mobile-responsive design
- Intuitive navigation and controls
- Consistent design language

### 4.2 Hardware Interfaces
- Compatible with standard desktop and mobile devices
- Supports touch screen interactions
- Works with standard web browsers

### 4.3 Software Interfaces
- MongoDB database integration
- RESTful API endpoints
- JWT authentication service
- Third-party services (if applicable)

### 4.4 Communications Interfaces
- HTTP/HTTPS communication protocol
- WebSocket for real-time messaging
- Secure data transmission

## 5. System Features

### 5.1 User Registration and Login
- Registration form with validation
- Login with email/password
- JWT token generation and validation
- Session management

### 5.2 Trip Creation and Management
- Trip creation form with all required fields
- Trip listing with filtering capabilities
- Trip detail view with attendee information
- Trip editing and deletion

### 5.3 Messaging System
- Real-time messaging interface
- Conversation list view
- Message sending and receiving
- Read status tracking

### 5.4 User Profiles
- Profile viewing and editing
- User activity tracking
- Trust score display
- Verification status

### 5.5 Admin Dashboard
- System overview dashboard
- User management panel
- Trip moderation tools
- Analytics visualization

### 5.6 Search and Discovery
- Trip search by destination
- Budget filtering
- Interest-based matching
- Travel style filtering

## 6. Data Requirements

### 6.1 Data Models

#### User Model
- id: string
- name: string
- email: string
- role: UserRole (TRAVELER or ADMIN)
- profilePic?: string
- bio?: string
- interests: string[]
- budget: number
- travelStyle: string[]
- trustScore: number
- verified: boolean

#### Trip Model
- id: string
- creatorId: string
- destination: string
- startDate: string
- endDate: string
- budget: number
- budgetBreakdown?: BudgetBreakdown
- itinerary?: ItineraryItem[]
- description: string
- style: string[]
- attendees: string[]
- status: 'active' | 'completed' | 'cancelled'

#### Message Model
- id: string
- senderId: string
- receiverId: string
- text: string
- timestamp: string

#### Notification Model
- id: string
- userId: string
- type: 'trip_update' | 'message' | 'match' | 'system'
- title: string
- message: string
- read: boolean
- relatedId?: string
- timestamp: string

### 6.2 Data Storage
- MongoDB for storing user, trip, message, and notification data
- Local storage for session management
- Environment variables for configuration

## 7. API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - User login

### Trips
- GET /api/trips - Get all active trips
- POST /api/trips - Create new trip
- GET /api/trips/:id - Get specific trip
- PUT /api/trips/:id - Update trip
- DELETE /api/trips/:id - Delete trip

### Messaging
- POST /api/messages/send - Send message
- GET /api/messages/conversation/:userId - Get messages with user
- GET /api/messages/conversations - Get user conversations
- PUT /api/messages/read/:messageId - Mark message as read
- GET /api/messages/unread-count - Get unread count

### Users
- GET /api/users/:id - Get user profile
- PUT /api/users/profile - Update user profile
- GET /api/users/:id/trips - Get user trips
- GET /api/users/notifications - Get user notifications
- PUT /api/users/notifications/:id/read - Mark notification as read

### Admin
- GET /api/admin/dashboard - Admin dashboard
- GET /api/admin/users - Get all users
- DELETE /api/admin/users/:id - Delete user
- GET /api/admin/trips - Get all trips
- DELETE /api/admin/trips/:id - Delete trip
- GET /api/admin/messages - Get all messages
- DELETE /api/admin/messages/:id - Delete message

### Analytics
- GET /api/analytics/system - System analytics
- GET /api/analytics/user-activity - User activity
- GET /api/analytics/trips - Trip analytics
- GET /api/analytics/messages - Message analytics
- POST /api/analytics/daily - Generate daily report

## 8. Development and Deployment

### 8.1 Technology Stack
- Frontend: React with TypeScript
- Backend: Node.js with Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT
- Build Tool: Vite

### 8.2 Project Structure
```
travelbuddy/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Business logic
│   │   ├── models/          # Database schemas
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Authentication and validation
│   │   └── server.js        # Main server file
│   └── package.json
├── components/              # Shared UI components
├── context/                 # React context providers
├── pages/                   # Page components
├── utils/                   # Utility functions
├── types.ts                 # TypeScript interfaces
└── README.md
```

### 8.3 Setup Instructions
1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ..
   npm install
   ```
4. Set up environment variables:
   ```bash
   cp backend/.env.example backend/.env
   ```
5. Start the backend server:
   ```bash
   cd backend
   npm start
   ```
6. Start the frontend:
   ```bash
   cd ..
   npm run dev
   ```

## 9. Future Enhancements

### 9.1 Planned Features
- Integration with travel booking services
- Photo sharing within trips
- Rating and review system
- Advanced trip planning tools
- Social media integration

### 9.2 Technical Improvements
- Enhanced security measures
- Improved performance optimizations
- Better error handling and logging
- Expanded testing coverage
- Mobile app development

## 10. Glossary

- **User**: A person registered in the system who can create and join trips
- **Trip**: A planned journey with specific destination, dates, and participants
- **Message**: Communication between users within the system
- **Notification**: System alerts sent to users about events or updates
- **Trust Score**: Numerical representation of user reliability and reputation
- **JWT**: JSON Web Token used for secure authentication

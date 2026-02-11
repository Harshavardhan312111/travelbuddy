# TravelBuddy - Full Stack Application

TravelBuddy is a full-stack travel companion application that connects travelers with similar interests and facilitates trip planning and communication.

## Features Implemented

### Backend Functionality (12 Total Features)

#### 1. Authentication & User Management
- User registration and login with JWT authentication
- User profile management
- Role-based access control (admin/traveler)

#### 2. Trip Management
- Create, read, update, and delete trips
- Trip listing and search functionality
- Trip attendance management

#### 3. Messaging System
- Real-time messaging between users
- Conversation threads
- Message read status tracking
- Unread message counters

#### 4. User Analytics & Notifications
- User activity tracking
- Notification system
- Trust score and verification management

#### 5. Admin Dashboard & Analytics
- Admin-only dashboard with system overview
- User management (verify, promote, ban)
- Trip and message moderation
- Comprehensive analytics reporting

#### 6. Advanced Features
- Trip matching algorithm
- Search and discovery
- Notification system
- Comprehensive API endpoints

### Frontend Functionality

#### 1. Authentication
- User registration and login forms
- Session management
- Protected routes

#### 2. Trip Management
- Trip creation form
- Trip listing and detail views
- Trip editing capabilities

#### 3. Messaging
- Chat interface
- Conversation list
- Message sending and receiving

#### 4. User Profiles
- Profile viewing and editing
- User activity tracking
- Trust score display

#### 5. Admin Interface
- Admin dashboard
- User management panel
- Trip moderation tools
- Analytics visualization

#### 6. Responsive Design
- Mobile-friendly UI
- Cross-platform compatibility

## Technical Architecture

### Backend Technologies
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- RESTful API design

### Frontend Technologies
- React with TypeScript
- Context API for state management
- Custom hooks
- Responsive UI components

### Database Models
1. **User** - User profiles and authentication
2. **Trip** - Travel plans and itineraries
3. **Message** - Communication between users
4. **Notification** - System alerts and updates
5. **Analytics** - System performance tracking

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Trips
- `GET /api/trips` - Get all active trips
- `POST /api/trips` - Create new trip
- `GET /api/trips/:id` - Get specific trip
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Messaging
- `POST /api/messages/send` - Send message
- `GET /api/messages/conversation/:userId` - Get messages with user
- `GET /api/messages/conversations` - Get user conversations
- `PUT /api/messages/read/:messageId` - Mark message as read
- `GET /api/messages/unread-count` - Get unread count

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/:id/trips` - Get user trips
- `GET /api/users/notifications` - Get user notifications
- `PUT /api/users/notifications/:id/read` - Mark notification as read

### Admin
- `GET /api/admin/dashboard` - Admin dashboard
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/trips` - Get all trips
- `DELETE /api/admin/trips/:id` - Delete trip
- `GET /api/admin/messages` - Get all messages
- `DELETE /api/admin/messages/:id` - Delete message

### Analytics
- `GET /api/analytics/system` - System analytics
- `GET /api/analytics/user-activity` - User activity
- `GET /api/analytics/trips` - Trip analytics
- `GET /api/analytics/messages` - Message analytics
- `POST /api/analytics/daily` - Generate daily report

## Getting Started

### Prerequisites
- Node.js v16+
- MongoDB installed and running
- npm or yarn package manager

### Installation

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

## Project Structure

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

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

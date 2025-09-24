# Spirit Squad Backend API Documentation

## Overview

This document provides comprehensive specifications for building the backend API for the Spirit Squad (NaTeSA) application. The backend will support user management, events, resources, sponsors, news, and analytics functionality.

## Technology Stack

- **Framework**: Node.js with Express.js
- **Database**: SQLite (for offline/local development) or PostgreSQL (for production)
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **File Storage**: Local file system (for offline) or cloud storage (AWS S3, etc.)
- **Validation**: Joi or express-validator
- **Security**: bcrypt for password hashing, helmet, cors

## Database Schema

### Users Table

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  status ENUM('Pending', 'Approved', 'Blocked', 'Alumni') DEFAULT 'Pending',
  branch VARCHAR(255),
  bec_role VARCHAR(255),
  is_alumni BOOLEAN DEFAULT FALSE,
  graduation_year INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Events Table

```sql
CREATE TABLE events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  description TEXT,
  location VARCHAR(255),
  time VARCHAR(50),
  created_by INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id)
);
```

### Event RSVPs Table

```sql
CREATE TABLE event_rsvps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  event_id INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (event_id) REFERENCES events(id),
  UNIQUE(user_id, event_id)
);
```

### Resources Table

```sql
CREATE TABLE resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(255) NOT NULL,
  type ENUM('PDF', 'Video', 'Document') NOT NULL,
  description TEXT,
  url VARCHAR(500),
  uploaded_by INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id)
);
```

### Sponsors Table

```sql
CREATE TABLE sponsors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company VARCHAR(255) NOT NULL,
  contact VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  level ENUM('Bronze', 'Silver', 'Gold') DEFAULT 'Bronze',
  logo VARCHAR(500),
  description TEXT,
  status ENUM('Pending', 'Approved') DEFAULT 'Pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### News Table

```sql
CREATE TABLE news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  date DATE NOT NULL,
  author_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id)
);
```

### Leadership Table

```sql
CREATE TABLE leadership (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  branch VARCHAR(255),
  email VARCHAR(255),
  bio TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

Base URL: `/api/v1`

### Authentication

#### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "branch": "string",
  "becRole": "string"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "string",
    "email": "string",
    "status": "Pending"
  }
}
```

#### POST /auth/login
Login user.

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": 1,
    "name": "string",
    "email": "string"
  }
}
```

#### POST /auth/logout
Logout user (client-side token removal).

### Users/Members

#### GET /members
Get all members (admin only).

**Response:**
```json
[
  {
    "id": 1,
    "name": "string",
    "email": "string",
    "status": "Approved",
    "branch": "string",
    "becRole": "string",
    "isAlumni": false,
    "graduationYear": null
  }
]
```

#### GET /members/alumni
Get alumni members.

#### GET /members/branch/:branch
Get members by branch.

#### PUT /members/:id
Update member (admin only).

#### DELETE /members/:id
Delete member (admin only).

#### POST /members/:id/approve
Approve member.

#### POST /members/:id/reject
Reject member.

#### POST /members/:id/block
Block member.

#### POST /members/:id/unblock
Unblock member.

#### POST /members/:id/move-to-alumni
Move to alumni.

### Events

#### GET /events
Get all events.

**Response:**
```json
[
  {
    "id": 1,
    "title": "string",
    "date": "2025-10-01",
    "description": "string",
    "location": "string",
    "time": "10:00 AM"
  }
]
```

#### POST /events
Create event (admin only).

**Request Body:**
```json
{
  "title": "string",
  "date": "2025-10-01",
  "description": "string",
  "location": "string",
  "time": "10:00 AM"
}
```

#### PUT /events/:id
Update event (admin only).

#### DELETE /events/:id
Delete event (admin only).

#### POST /events/:id/rsvp
RSVP to event (authenticated users).

### Resources

#### GET /resources
Get all resources.

**Response:**
```json
[
  {
    "id": 1,
    "title": "string",
    "type": "PDF",
    "description": "string",
    "url": "string"
  }
]
```

#### POST /resources
Upload resource (admin only).

**Request Body:** (multipart/form-data)
- title: string
- type: PDF|Video|Document
- description: string
- file: file

#### PUT /resources/:id
Update resource.

#### DELETE /resources/:id
Delete resource.

#### GET /resources/:id/download
Download resource.

### Sponsors

#### POST /sponsors
Submit sponsor form.

**Request Body:**
```json
{
  "company": "string",
  "contact": "string",
  "email": "string",
  "level": "Bronze"
}
```

#### GET /sponsors/pending
Get pending sponsors (admin only).

#### PUT /sponsors/:id/approve
Approve sponsor (admin only).

#### GET /sponsors/:id/dashboard
Get sponsor dashboard.

**Response:**
```json
{
  "level": "Gold",
  "eventsSponsored": 2,
  "benefits": ["Logo on website", "Booth at events"]
}
```

### News

#### GET /news
Get all news.

**Response:**
```json
[
  {
    "id": 1,
    "title": "string",
    "content": "string",
    "date": "2025-09-01",
    "author": "string"
  }
]
```

#### POST /news
Create news (admin only).

#### PUT /news/:id
Update news.

#### DELETE /news/:id
Delete news.

### Leadership

#### GET /leadership
Get leadership team.

**Response:**
```json
[
  {
    "id": 1,
    "name": "string",
    "position": "President",
    "branch": "string",
    "email": "string",
    "bio": "string"
  }
]
```

### Analytics

#### GET /analytics
Get analytics data (admin only).

**Response:**
```json
[
  { "label": "Members", "value": 150 },
  { "label": "Events", "value": 10 },
  { "label": "Resources", "value": 50 },
  { "label": "Sponsors", "value": 5 }
]
```

## Authentication & Authorization

- Use JWT tokens for authentication
- Protect admin routes with role-based access (check becRole === 'Master Admin' or similar)
- Implement middleware for token verification
- Password hashing with bcrypt
- Rate limiting for auth endpoints

## File Upload

- Use multer for file uploads
- Store files in `uploads/` directory locally
- Generate unique filenames
- For production, consider cloud storage

## Error Handling

- Use consistent error response format:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Environment Variables

- DATABASE_URL
- JWT_SECRET
- PORT
- UPLOAD_PATH

## Deployment

For offline/local:
- Run with SQLite
- Serve static files from local directory

For production:
- Use PostgreSQL
- Deploy to Heroku, AWS, etc.
- Use cloud storage for files

## Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.0",
    "sequelize": "^6.21.0",
    "sqlite3": "^5.1.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "multer": "^1.4.5-lts.1",
    "cors": "^2.8.5",
    "helmet": "^6.0.0",
    "dotenv": "^16.0.0"
  }
}
```

## Project Structure

```
backend/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── eventController.js
│   ├── resourceController.js
│   ├── sponsorController.js
│   ├── newsController.js
│   └── analyticsController.js
├── middleware/
│   ├── auth.js
│   ├── upload.js
│   └── validation.js
├── models/
│   ├── User.js
│   ├── Event.js
│   ├── Resource.js
│   ├── Sponsor.js
│   ├── News.js
│   └── Leadership.js
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── events.js
│   ├── resources.js
│   ├── sponsors.js
│   ├── news.js
│   └── analytics.js
├── uploads/
├── app.js
├── server.js
└── package.json
```

This specification provides a complete blueprint for implementing the Spirit Squad backend API.
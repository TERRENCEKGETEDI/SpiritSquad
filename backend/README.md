# Spirit Squad Backend API

This is the backend API for the Spirit Squad (NaTeSA) application, built with Node.js, Express, and Sequelize ORM using SQLite database.

## Prerequisites

- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js)

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
PORT=5000
JWT_SECRET=your-secret-key-here
```

- `PORT`: The port on which the server will run (default: 5000)
- `JWT_SECRET`: Secret key for JWT token signing (change this in production)

## Running the Application

### Development Mode
```bash
npm run dev
```
This starts the server with nodemon for automatic restarts on file changes.

### Production Mode
```bash
npm start
```
This starts the server with Node.js.

The server will run on `http://localhost:5000` (or the port specified in your `.env` file).

## Database

The application uses SQLite as the database. The database file (`database.sqlite`) is automatically created in the backend directory when the server starts.

### Database Synchronization

The server automatically syncs the database schema on startup. If you need to reset the database during development, you can modify the `force` option in `server.js`:

```javascript
await sequelize.sync({ force: true }); // This will drop and recreate all tables
```

**Warning:** Setting `force: true` will delete all existing data.

## API Endpoints

The API is versioned under `/api/v1/`. All responses follow the format:

```json
{
  "success": true,
  "data": "...",
  "message": "Optional message"
}
```

### Authentication Endpoints (`/api/v1/auth`)
- `POST /register` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `POST /change-password` - Change password
- `POST /request-password-reset` - Request password reset
- `POST /reset-password` - Reset password with token

### User Management (`/api/v1/members`)
- `GET /` - Get all members (admin only)
- `GET /:id` - Get member by ID
- `PUT /:id` - Update member (admin only)
- `DELETE /:id` - Delete member (admin only)
- `PUT /:id/status` - Update member status (admin only)

### Branches (`/api/v1/branches`)
- `GET /` - Get all branches
- `POST /` - Create branch (admin only)
- `PUT /:id` - Update branch (admin only)
- `DELETE /:id` - Delete branch (admin only)

### Events (`/api/v1/events`)
- `GET /` - Get all events
- `GET /:id` - Get event by ID
- `POST /` - Create event (admin only)
- `PUT /:id` - Update event (admin only)
- `DELETE /:id` - Delete event (admin only)
- `POST /:id/rsvp` - RSVP to event

### Resources (`/api/v1/resources`)
- `GET /` - Get all resources
- `GET /:id` - Get resource by ID
- `POST /` - Upload resource (admin only)
- `PUT /:id` - Update resource (admin only)
- `DELETE /:id` - Delete resource (admin only)

### Sponsors (`/api/v1/sponsors`)
- `GET /` - Get all sponsors
- `GET /:id` - Get sponsor by ID
- `POST /` - Create sponsor (admin only)
- `PUT /:id` - Update sponsor (admin only)
- `DELETE /:id` - Delete sponsor (admin only)

### News (`/api/v1/news`)
- `GET /` - Get all news
- `GET /:id` - Get news by ID
- `POST /` - Create news (admin only)
- `PUT /:id` - Update news (admin only)
- `DELETE /:id` - Delete news (admin only)

### Leadership (`/api/v1/leadership`)
- `GET /` - Get leadership team
- `POST /` - Add leadership member (admin only)
- `PUT /:id` - Update leadership member (admin only)
- `DELETE /:id` - Remove leadership member (admin only)

### Analytics (`/api/v1/analytics`)
- `GET /dashboard` - Get dashboard analytics (admin only)
- `GET /members` - Get member analytics (admin only)
- `GET /events` - Get event analytics (admin only)

### Health Check
- `GET /api/v1/health` - Server health check

## File Uploads

Uploaded files are stored in the `uploads/` directory and served at `/uploads/` endpoint.

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## User Roles

- **Student Member**: Basic user access
- **BEC Committee**: Branch Executive Committee - admin access for their branch
- **NEC Member**: National Executive Committee - full admin access
- **Master Admin**: Supreme admin access with bulk operations

## Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── controllers/             # Route controllers
├── middleware/
│   ├── auth.js             # Authentication middleware
│   ├── upload.js           # File upload middleware
│   └── validation.js       # Input validation
├── models/                 # Sequelize models
├── routes/                 # API routes
├── scripts/                # Utility scripts
├── uploads/                # Uploaded files
├── app.js                  # Express app setup
├── server.js               # Server entry point
└── package.json
```

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for database operations
- **SQLite** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **multer** - File uploads
- **cors** - Cross-origin resource sharing
- **helmet** - Security middleware
- **dotenv** - Environment variables

## Development

### Adding New Routes

1. Create a controller in `controllers/`
2. Create a route file in `routes/`
3. Add the route to `app.js`
4. Update this README

### Database Migrations

Since SQLite doesn't support migrations like other databases, schema changes are handled by Sequelize sync. For production, consider using a migration-capable database like PostgreSQL.

## Testing

For API testing, you can use tools like Postman or curl. The health check endpoint can be used to verify the server is running:

```bash
curl http://localhost:5000/api/v1/health
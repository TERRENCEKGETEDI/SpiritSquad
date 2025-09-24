# Spirit Squad (NaTeSA) Application

This is the full-stack application for NaTeSA (Nazareth Tertiary Students Association), a platform for university students to connect, access resources, and participate in events. The application consists of a React frontend and a Node.js/Express backend with SQLite database.

## Prerequisites

- **Node.js** (version 18 or higher) - Download from [nodejs.org](https://nodejs.org/)
- **npm** (comes with Node.js)

## Installation and Running

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:5000` (or the port specified in your configuration).

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5174`.

### Accessing the Application

Once both servers are running, open your browser and go to `http://localhost:5174` to access the application.

## Frontend Mock Data Version

The `frontend_mockdata` folder contains a separate frontend version that uses mock data and does not require the backend to be running. This is useful for frontend development, testing UI components, or demonstrating the application without setting up the full backend.

To run the mock data version:

1. Navigate to the mock data frontend directory:
   ```bash
   cd frontend_mockdata/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

Note: The mock data version runs independently and does not interact with the backend database.

## Project Structure

- `backend/` - Node.js/Express API server with SQLite database
- `frontend/` - React application (connects to backend)
- `frontend_mockdata/` - Standalone React application with mock data

## Technologies Used

### Backend
- Node.js
- Express.js
- Sequelize ORM
- SQLite database
- JWT authentication
- Multer for file uploads

### Frontend
- React 19
- React Router DOM
- Vite
- Custom CSS with CSS Variables
- ESLint

## Testing

For testing instructions, including test user accounts and features to test, refer to the README files in the respective directories:
- [Frontend README](frontend/README.md)
- [Frontend Mock Data README](frontend_mockdata/frontend/README.md)
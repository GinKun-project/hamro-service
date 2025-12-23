# Hamro Service - Full Stack Authentication App

A modern, scalable full-stack authentication application built with React (Vite) and Node.js (Express).

## Project Structure

```
Hamro Service/
├── frontend/          # React + Vite frontend
├── backend/           # Node.js + Express backend
└── README.md
```

## Tech Stack

### Frontend
- **Vite** - Build tool and dev server
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS** - Custom styling with CSS variables

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database (via Mongoose)
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **Zod** - Request validation

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/hamro-service
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

For MongoDB Atlas, use:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hamro-service
```

4. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `frontend/` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Create a new user account
  - Body: `{ email, password, name? }`
  - Returns: `{ user, token }`

- `POST /api/auth/login` - Login with email and password
  - Body: `{ email, password }`
  - Returns: `{ user, token }`

- `GET /api/auth/me` - Get current user (protected)
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ user }`

## Features

### Security
- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- Generic error messages for invalid credentials
- Input validation on both client and server
- Protected routes with authentication middleware

### User Experience
- Modern, responsive UI design
- Form validation with inline error messages
- Loading states for async operations
- Toast notifications for errors
- Password visibility toggle
- Smooth transitions and animations

### Code Organization
- Feature-based module structure (backend)
- Reusable component architecture (frontend)
- Centralized error handling
- Environment-based configuration

## Development

### Running Both Servers

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

### Building for Production

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## Project Structure Details

### Backend Structure
```
backend/
├── src/
│   ├── config/          # Database and environment config
│   ├── modules/         # Feature modules (auth, user)
│   ├── middleware/      # Auth and error middleware
│   ├── utils/           # Utility functions
│   ├── app.js           # Express app configuration
│   └── server.js        # Server entry point
├── .env                 # Environment variables
└── package.json
```

### Frontend Structure
```
frontend/
├── src/
│   ├── app/             # App configuration and routes
│   ├── pages/           # Page components (Login, Signup, Home)
│   ├── components/      # Reusable components
│   ├── styles/          # Global styles and tokens
│   └── main.jsx         # Entry point
├── .env                 # Environment variables
└── package.json
```

## Notes

- JWT tokens are stored in `localStorage` under the key `auth_token`
- The app uses a dark theme by default with light mode support via CSS media queries
- All API requests include the JWT token in the `Authorization` header
- Invalid or expired tokens automatically redirect to the login page

## License

ISC


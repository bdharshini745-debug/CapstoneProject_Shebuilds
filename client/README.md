# Smart Study Planner

## 1. Project Overview

Smart Study Planner is a web-based application designed to help students organize and manage their study schedules effectively. It allows users to create study sessions, set reminders, track their study activities, and manage their learning time.

The application provides a simple and user-friendly interface to help students improve their time management and study habits.

## 2. Features

- **User Registration:** New users can create an account.
- **User Login:** Registered users can securely log in.
- **JWT Authentication:** Protects user accounts and private API routes.
- **Add Study Session:** Users can add subjects, topics, study dates, durations, and reminder times.
- **View Study Sessions:** Users can view their saved study sessions.
- **Update Study Session:** Users can modify their existing study details.
- **Delete Study Session:** Users can remove unwanted study sessions.
- **User-Specific Data:** Each user can access only their own study sessions.
- **Date Validation:** Prevents users from selecting past study dates.

## 3. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Bootstrap
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## 4. Project Architecture

The application follows a client-server architecture.

```text
          USER
           |
           v
     REACT FRONTEND
           |
           | HTTP Requests
           | JWT Token
           v
     EXPRESS SERVER
           |
           v
     AUTH MIDDLEWARE
           |
           v
     CONTROLLER
           |
           v
       MONGODB
```

**Frontend:** Provides the user interface and collects user input.

**Backend:** Handles API requests and application logic.

**Authentication Middleware:** Verifies the JWT token before allowing access to protected routes.

**MongoDB:** Stores user information and study session details.

## 5. Project Folder Structure

```text
Smart-Study-Planner/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── loginComponent.jsx
│       │   ├── registerComponent.jsx
│       │   ├── dashboardComponent.jsx
│       │   └── addsessionComponent.jsx
│       │
│       ├── App.jsx
│       ├── App.css
│       └── index.js
│
├── server/
│   ├── controllers/
│   │   └── sessioncontroller.js
│   │
│   ├── models/
│   │   ├── loginmodel.js
│   │   └── sessionmodel.js
│   │
│   ├── routes/
│   │   └── sessionRoutes.js
│   │
│   ├── middleware/
│   │   └── authmiddleware.js
│   │
│   └── server.js
│
└── README.md
```

## 6. Installation and Setup

### Step 1: Clone the Repository

git clone <your-repository-url>


### Step 2: Navigate to the Project Folder

cd Smart-Study-Planner

### Step 3: Install Backend Dependencies

cd server
npm install

### Step 4: Configure Environment Variables

Create a `.env` file inside the server folder and configure:

PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

### Step 5: Start the Backend Server

npm start

### Step 6: Install Frontend Dependencies

Open another terminal:

cd client
npm install

### Step 7: Start the React Application


npm start

The application will open in your browser.

## 7. Authentication

The project uses JSON Web Token (JWT) authentication.

1. The user registers with their details.
2. The user logs in with their email and password.
3. The backend verifies the password.
4. A JWT token is generated after successful login.
5. The frontend sends the token in the Authorization header.
6. Authentication middleware verifies the token before allowing access to protected routes.

Example:

Authorization: Bearer <JWT_TOKEN>

## 8. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register` | Register a user |
| POST | `/api/login` | Login a user |
| POST | `/api/sessions` | Add a study session |
| GET | `/api/sessions` | View all study sessions |
| GET | `/api/sessions/:email` | View a specific session |
| PATCH | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |

*The registration and login paths should match the routes configured in your server.*

## 9. Future Enhancements

- Weekly and monthly study reports.
- Study progress tracking.
- Calendar view for study schedules.
- Automatic study reminders.
- Subject-wise performance analysis.
- Dark mode.

## 10. Conclusion

Smart Study Planner helps students plan their study activities in an organized way. It provides secure login, study session management, and user-specific data access. This project demonstrates the practical use of React, Node.js, Express.js, MongoDB, and JWT authentication in developing a full-stack web application.




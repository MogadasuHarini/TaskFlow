# TaskFlow – Full-Stack Task Management Application

**Organize your work. Achieve your goals.**

TaskFlow is a full-stack task management application built using the MERN stack. It helps users manage their daily tasks through a simple and user-friendly dashboard.

## Features

- User Registration and Login
- Secure password hashing
- JWT-based authentication
- Create new tasks
- View and search tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Filter tasks by All, Active, and Completed
- Form validation to prevent empty task titles
- Automatic trimming of unnecessary spaces
- Responsive dashboard interface

## Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

**Deployment**
- Render
- MongoDB Atlas

## Live Demo

- **Frontend:** https://taskflow-vjbl.onrender.com
- **Backend:** https://taskflow-backend-jc8g.onrender.com

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── models/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
├── .gitignore
├── README.md
└── CODEZERO_AI_USAGE.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/MogadasuHarini/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own credentials. Never upload your `.env` file to GitHub.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal from the TaskFlow project folder:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

Make sure the frontend API configuration points to your running backend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/tasks` | Get user's tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Protected task routes require a valid JWT bearer token.

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Task operations are restricted to the authenticated user.
- Environment variables are used for sensitive configuration.
- `.env` files and `node_modules` are excluded using `.gitignore`.
- Never commit passwords, database connection strings, JWT secrets, or other credentials to GitHub.

## Development and AI Usage

CodeZero AI was used as a development assistance tool for selected activities, including project architecture analysis, task search functionality, and task form validation.

The generated changes were reviewed and manually tested during development.

For details, see [CODEZERO_AI_USAGE.md](CODEZERO_AI_USAGE.md).

## Author

**Mogadasu Harini**

GitHub: https://github.com/MogadasuHarini

---

*TaskFlow – Organize your work. Achieve your goals.*

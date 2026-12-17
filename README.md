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

## Application Architecture

TaskFlow follows a client-server architecture.

- **Frontend:** React provides the user interface and handles user interactions.
- **Backend:** Node.js and Express.js provide REST API endpoints.
- **Database:** MongoDB stores user and task information.
- **Authentication:** JWT is used to authenticate users and protect task-related routes.

The frontend communicates with the backend through HTTP requests, and the backend interacts with MongoDB using Mongoose.

## API Endpoints

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login               |
| GET    | `/api/tasks`         | Get user tasks      |
| POST   | `/api/tasks`         | Create a task       |
| PATCH  | `/api/tasks/:id`     | Update a task       |
| DELETE | `/api/tasks/:id`     | Delete a task       |

Protected task routes require a valid JWT bearer token.

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Task operations are restricted to the authenticated user.
- Environment variables are used for sensitive configuration.
- `.env` files are excluded using `.gitignore`.

**Important:** Never commit passwords, database connection strings, JWT secrets, or other credentials to GitHub.

## Testing and Known Limitations

### Manual Testing

The following functionality was checked manually during development:

- User registration and login.
- Creating, editing, and deleting tasks.
- Marking tasks as completed.
- Searching tasks by title.
- Filtering tasks by status.
- Validating empty and whitespace-only task titles.

### Known Limitations

- No automated test suite is currently configured.
- The deployed application requires an internet connection.
- Initial loading may take longer if the free hosting service has been inactive.

## Development and AI Usage

Code0 AI was used as a development assistance tool for selected activities, including project architecture analysis, task search functionality, and task form validation.

AI-generated suggestions were reviewed, and relevant changes were manually tested.

For detailed activities, verification steps, and outcomes, see [Code0 AI Usage Documentation](CODEZERO_AI_USAGE.md).

## Author

**Mogadasu Harini**

GitHub: https://github.com/MogadasuHarini

---

_TaskFlow – Organize your work. Achieve your goals._

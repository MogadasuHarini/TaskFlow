
import { useEffect, useState } from "react";
import "./App.css";

// Local development and online deployment API URL
// Local development and online deployment API URL
const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://taskflow-backend-jc8g.onrender.com/api";

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("taskflow_user") || "null");
  } catch {
    return null;
  }
}

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem("taskflow_token")
  );

  const [user, setUser] = useState(getSavedUser);

  const [authMode, setAuthMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState("");
  const [authError, setAuthError] = useState("");

  // Logout / Expired Session
  const logout = () => {
    localStorage.removeItem("taskflow_token");
    localStorage.removeItem("taskflow_user");

    setToken(null);
    setUser(null);
    setTasks([]);
    setPassword("");
  };

  // Common secure Task API request
  const taskRequest = async (path = "", options = {}) => {
    const response = await fetch(`${API_URL}/tasks${path}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (response.status === 401) {
      logout();
      setAuthError("Your session expired. Please login again.");
      throw new Error("Session expired. Please login again.");
    }

    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  };

  // Load logged-in user's tasks
  useEffect(() => {
    let active = true;

    if (!token) {
      setTasks([]);
      setLoading(false);
      return;
    }

    const loadTasks = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await taskRequest();

        if (active) {
          setTasks(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load tasks");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadTasks();

    return () => {
      active = false;
    };
  }, [token]);

  // Login and Registration
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");

    if (authMode === "register" && password.length < 8) {
      setAuthError("Password must be at least 8 characters.");
      return;
    }

    setAuthLoading(true);

    try {
      if (authMode === "register") {
        const registerResponse = await fetch(
          `${API_URL}/auth/register`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name,
              email,
              password,
            }),
          }
        );

        const registerData = await registerResponse.json();

        if (!registerResponse.ok) {
          throw new Error(
            registerData.message || "Registration failed"
          );
        }
      }

      // Login after registration, or normal login
      const loginResponse = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const loginData = await loginResponse.json();

      if (!loginResponse.ok) {
        throw new Error(loginData.message || "Login failed");
      }

      if (!loginData.token || !loginData.user) {
        throw new Error("Invalid login response from server");
      }

      localStorage.setItem("taskflow_token", loginData.token);
      localStorage.setItem(
        "taskflow_user",
        JSON.stringify(loginData.user)
      );

      setUser(loginData.user);
      setToken(loginData.token);
      setPassword("");
      setName("");
      setAuthError("");
      setError("");

    } catch (err) {
      setAuthError(err.message || "Something went wrong");
    } finally {
      setAuthLoading(false);
    }
  };

  // Add Task
  const addTask = async (e) => {
    e.preventDefault();

    if (!newTask.trim()) {
      setError("Task title cannot be empty or contain only spaces.");
      return;
    }

    try {
      setError("");

      const data = await taskRequest("", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTask.trim(),
        }),
      });

      setTasks((previous) => [data, ...previous]);
      setNewTask("");

    } catch (err) {
      setError(err.message || "Unable to add task");
    }
  };

  // Complete or Uncomplete Task
  const toggleTask = async (task) => {
    try {
      setError("");

      const updatedTask = await taskRequest(`/${task._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !task.completed,
        }),
      });

      setTasks((previous) =>
        previous.map((item) =>
          item._id === task._id ? updatedTask : item
        )
      );

    } catch (err) {
      setError(err.message || "Unable to update task");
    }
  };

  // Edit Task
  const editTask = async (task) => {
    const updatedTitle = window.prompt(
      "Enter new task name:",
      task.title
    );

    if (updatedTitle === null) return;

    if (!updatedTitle.trim()) {
      setError("Task title cannot be empty");
      return;
    }

    try {
      setError("");

      const updatedTask = await taskRequest(`/${task._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: updatedTitle.trim(),
        }),
      });

      setTasks((previous) =>
        previous.map((item) =>
          item._id === task._id ? updatedTask : item
        )
      );

    } catch (err) {
      setError(err.message || "Unable to edit task");
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await taskRequest(`/${id}`, {
        method: "DELETE",
      });

      setTasks((previous) =>
        previous.filter((task) => task._id !== id)
      );

    } catch (err) {
      setError(err.message || "Unable to delete task");
    }
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const filteredTasks = tasks
    .filter((task) => {
      if (filter === "Active") return !task.completed;
      if (filter === "Completed") return task.completed;
      return true;
    })
    .filter((task) => {
      if (search.trim() === "") return true;
      return task.title.toLowerCase().includes(search.toLowerCase());
    });

  return (
    <div className="app">

      <header className="header">
        <div className="header-content">
          <div>
            <h1>TaskFlow</h1>
            <p>Organize your work. Achieve your goals.</p>
          </div>

          {token && (
            <button
              type="button"
              className="logout-btn"
              onClick={logout}
            >
              Logout
            </button>
          )}
        </div>
      </header>

      {!token ? (

        // LOGIN / REGISTRATION PAGE
        <main className="auth-container">
          <section className="auth-card">

            <h2>
              {authMode === "login"
                ? "Welcome Back!"
                : "Create Your Account"}
            </h2>

            <p className="auth-subtitle">
              {authMode === "login"
                ? "Login to manage your tasks."
                : "Register to get started with TaskFlow."}
            </p>

            <form
              className="auth-form"
              onSubmit={handleAuthSubmit}
            >

              {authMode === "register" && (
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={authMode === "register" ? 8 : undefined}
                required
              />

              {authError && (
                <p className="auth-error">{authError}</p>
              )}

              <button
                type="submit"
                disabled={authLoading}
              >
                {authLoading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Login"
                    : "Register"}
              </button>
            </form>

            <div className="auth-switch">
              {authMode === "login" ? (
                <>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("register");
                      setAuthError("");
                    }}
                  >
                    Register
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthError("");
                    }}
                  >
                    Login
                  </button>
                </>
              )}
            </div>

          </section>
        </main>

      ) : (

        // SECURE TASK DASHBOARD
        <main className="container">

          <section className="welcome">
            <div>
              <h2>My Dashboard</h2>
              <p>
                Welcome, {user?.name || "User"}!
              </p>
            </div>

            <span className="date">
              {new Date().toLocaleDateString("en-IN")}
            </span>
          </section>

          <section className="stats">

            <div className="stat-card">
              <span>Total Tasks</span>
              <h2>{tasks.length}</h2>
            </div>

            <div className="stat-card">
              <span>Active Tasks</span>
              <h2>{tasks.length - completedCount}</h2>
            </div>

            <div className="stat-card">
              <span>Completed</span>
              <h2>{completedCount}</h2>
            </div>

          </section>

          <section className="task-section">

            <h2>Add a New Task</h2>

            <form
              className="task-form"
              onSubmit={addTask}
            >
              <input
                type="text"
                placeholder="Enter your task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
              />

              <button type="submit">
                + Add Task
              </button>
            </form>

            {error && (
              <p className="empty">Error: {error}</p>
            )}

            <div className="task-heading">
              <h2>My Tasks</h2>

              <div className="filters">
                {["All", "Active", "Completed"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={
                      filter === item
                        ? "filter active"
                        : "filter"
                    }
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>

            <div className="task-list">

              {loading ? (
                <p className="empty">Loading tasks...</p>

              ) : filteredTasks.length === 0 ? (
                <p className="empty">
                  {search.trim() !== ""
                    ? "No tasks match your search."
                    : "No tasks found. Add a new task!"}
                </p>

              ) : (
                filteredTasks.map((task) => (
                  <div
                    className="task-item"
                    key={task._id}
                  >

                    <label className="task-label">

                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task)}
                      />

                      <span
                        className={
                          task.completed ? "completed" : ""
                        }
                      >
                        {task.title}
                      </span>

                    </label>

                    <div className="task-actions">

                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => editTask(task)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => deleteTask(task._id)}
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                ))
              )}

            </div>
          </section>
        </main>
      )}

    </div>
  );
}

export default App;

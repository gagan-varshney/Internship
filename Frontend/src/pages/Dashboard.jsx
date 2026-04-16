import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!title.trim()) {
      return alert("Please enter a task title.");
    }

    try {
      await API.post("/tasks", { title: title.trim() });
      setTitle("");
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.msg || "Unable to add task.");
    }
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    const nextStatus = task.status === "completed" ? "pending" : "completed";
    await API.put(`/tasks/${task._id}`, { status: nextStatus });
    fetchTasks();
  };

  const startEdit = (task) => {
    setEditingTask(task._id);
    setEditTitle(task.title);
  };

  const saveEdit = async () => {
    if (!editTitle.trim()) {
      return alert("Task title cannot be empty.");
    }
    try {
      await API.put(`/tasks/${editingTask}`, { title: editTitle.trim() });
      setEditingTask(null);
      setEditTitle("");
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.msg || "Unable to update task.");
    }
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditTitle("");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTasks();
  }, [navigate]);

  const completedCount = tasks.filter((task) => task.status === "completed").length;

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Your workspace</p>
          <h1>Task manager</h1>
          <p className="page-copy">Create, complete, and remove tasks with a fast, simple workflow.</p>
        </div>
        <div className="stats-card">
          <div>
            <strong>{tasks.length}</strong>
            <span>Tasks</span>
          </div>
          <div>
            <strong>{completedCount}</strong>
            <span>Completed</span>
          </div>
        </div>
      </div>

      <div className="task-input-card">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task"
          className="form-control"
        />
        <button className="button button-primary" onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="tasks-grid">
        {loading ? (
          <div className="empty-state">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">No tasks yet. Add one to get started.</div>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="task-card">
              <div>
                {editingTask === task._id ? (
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="form-control"
                    autoFocus
                  />
                ) : (
                  <h3>{task.title}</h3>
                )}
                <span className={`status-badge ${task.status === "completed" ? "status-complete" : "status-pending"}`}>
                  {task.status}
                </span>
              </div>
              <div className="task-actions">
                {editingTask === task._id ? (
                  <>
                    <button className="button button-primary" onClick={saveEdit}>
                      Save
                    </button>
                    <button className="button button-ghost" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="button button-secondary" onClick={() => toggleStatus(task)}>
                      {task.status === "completed" ? "Mark Pending" : "Mark Done"}
                    </button>
                    <button className="button button-ghost" onClick={() => startEdit(task)}>
                      Edit
                    </button>
                    <button className="button button-ghost button-danger" onClick={() => deleteTask(task._id)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
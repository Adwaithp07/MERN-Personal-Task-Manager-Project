import { useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>My Tasks</h2>

      {/* Add Task */}
      <div style={{ marginBottom: "20px" }}>
        <input
          style={{
            width: "300px",
            padding: "8px",
            marginRight: "10px",
          }}
          placeholder="New task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          style={{
            padding: "8px 15px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
          onClick={addTask}
        >
          Add Task
        </button>
      </div>

      {/* Task List */}
      <div style={{ maxWidth: "500px", margin: "0 auto" }}>
        {tasks.map((t) => (
          <div
            key={t.id}
            style={{
              background: "white",
              padding: "12px",
              margin: "10px 0",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <span style={{ maxWidth: "300px", wordBreak: "break-word" }}>
              {t.title}
            </span>

            <button
              style={{
                padding: "5px 10px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
              onClick={() => deleteTask(t.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Logout */}
      
      <div style={{ marginTop: "20px" }}>
        <button
          style={{
            padding: "8px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            
          }}
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
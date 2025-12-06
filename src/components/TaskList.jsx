import React, { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskList() {
  const { tasks, setTasks, filter } = useContext(TaskContext);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const visible = tasks.filter((t) => {
    if (filter === "all") return true;
    return t.status === filter;
  });

  const toggleStatus = (id) => {
    const updated = tasks.map((task) =>
      task.id === id
        ? { ...task, status: task.status === "pending" ? "completed" : "pending" }
        : task
    );
    setTasks(updated);
  };

  const deleteTask = (id) => {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
  };

  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    if (editText.trim() === "") return;
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, description: editText.trim() } : task
    );
    setTasks(updated);
    setEditId(null);
    setEditText("");
  };

  return (
    <div>
      {visible.length === 0 ? (
        <p style={{ textAlign: "center", color: "var(--muted)" }}>No tasks found.</p>
      ) : (
        visible.map((task) => (
          <div key={task.id} className="task-card" role="listitem">
            {editId === task.id ? (
              <>
                <div style={{ flex: 1 }}>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "8px",
                      borderRadius: 8,
                      border: "1px solid rgba(0,0,0,0.06)",
                    }}
                  />
                </div>
                <div className="task-actions">
                  <button
                    className="btn"
                    onClick={() => saveEdit(task.id)}
                    style={{ background: "linear-gradient(90deg,#4ade80,#16a34a)", color: "#fff" }}
                  >
                    Save
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="task-left">
                  <input
                    type="checkbox"
                    checked={task.status === "completed"}
                    onChange={() => toggleStatus(task.id)}
                  />
                  <p style={{ textDecoration: task.status === "completed" ? "line-through" : "none" }}>
                    {task.description}
                  </p>
                </div>

                <div className="task-actions">
                  <button
                    className="icon-btn icon-edit"
                    title="Edit"
                    onClick={() => startEdit(task.id, task.description)}
                    aria-label="Edit task"
                  >
                    ✏️
                  </button>
                  <button
                    className="icon-btn icon-delete"
                    title="Delete"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    🗑️
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
import React, { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskInput() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") {
      alert("Task cannot be empty!");
      return;
    }

    const newTask = {
      id: Date.now(),
      description: text.trim(),
      status: "pending",
    };

    setTasks([...tasks, newTask]);
    setText("");
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleAdd}>Add Task</button>
    </div>
  );
}

export default TaskInput;
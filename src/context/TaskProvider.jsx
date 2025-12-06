import { useState } from "react";
import { TaskContext } from "./TaskContext";

function TaskProvider({ children }) {
  const [tasks, setTasksState] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");

  const setTasks = (newTasks) => {
    setTasksState(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  };

  return (
    <TaskContext.Provider value={{ tasks, setTasks, filter, setFilter }}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;
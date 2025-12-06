import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function Footer({ compact = false }) {
  const { tasks } = useContext(TaskContext);
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;
  const remaining = total - completed;

  return (
    <footer className={compact ? "compact" : ""} aria-live="polite">
      <span>Total: {total}</span>
      <span>Completed: {completed}</span>
      <span>Remaining: {remaining}</span>
    </footer>
  );
}

export default Footer;
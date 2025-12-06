import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function FilterButtons() {
  const { filter, setFilter } = useContext(TaskContext);

  return (
    <div className="filter-row">
      <button
        className="btn btn-ghost"
        onClick={() => setFilter("all")}
        style={{ borderColor: filter === "all" ? "var(--accent)" : undefined }}
      >
        All
      </button>
      <button
        className="btn btn-ghost"
        onClick={() => setFilter("pending")}
        style={{ borderColor: filter === "pending" ? "var(--accent)" : undefined }}
      >
        Pending
      </button>
      <button
        className="btn btn-ghost"
        onClick={() => setFilter("completed")}
        style={{ borderColor: filter === "completed" ? "var(--accent)" : undefined }}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterButtons;
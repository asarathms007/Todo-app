import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") {
      alert("Task cannot be empty!");
      return;
    }
    addTask(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-input">
      <input
        type="text"
        value={input}
        placeholder="Enter a new task..."
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TaskInput;

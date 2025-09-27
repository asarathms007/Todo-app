import React, { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  const API_URL = "http://localhost:5000/api/tasks";

  useEffect(() => {
    axios.get(API_URL).then((res) => setTasks(res.data));
  }, []);

  const addTask = async (title) => {
    const newTask = { title, completed: false };
    const res = await axios.post(API_URL, newTask);
    setTasks([...tasks, res.data]);
  };

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t._id === id);
    const updated = { ...task, completed: !task.completed };
    const res = await axios.put(`${API_URL}/${id}`, updated);
    setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const editTask = async (id, newTitle) => {
    const task = tasks.find((t) => t._id === id);
    const updated = { ...task, title: newTitle };
    const res = await axios.put(`${API_URL}/${id}`, updated);
    setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
  };

  const filteredTasks =
    filter === "All"
      ? tasks
      : filter === "Completed"
      ? tasks.filter((t) => t.completed)
      : tasks.filter((t) => !t.completed);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <h1>To-Do App with React Hooks</h1>
      <p className="counter">
        ✅ {completedCount} of {tasks.length} tasks completed
      </p>
      <TaskInput addTask={addTask} />
      <Filter setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;

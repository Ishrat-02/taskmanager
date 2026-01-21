import React, { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import { DragDropContext } from "@hello-pangea/dnd";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  const [notify, setNotify] = useState(() => {
    const saved = localStorage.getItem("notify");
    return saved !== null ? JSON.parse(saved) : true;
  });

  // Persist data
  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("darkMode", JSON.stringify(darkMode)), [darkMode]);
  useEffect(() => localStorage.setItem("notify", JSON.stringify(notify)), [notify]);

  // Request browser notification permission
  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // Check overdue/upcoming tasks
  useEffect(() => {
    if (!notify || Notification.permission !== "granted") return;
    const now = new Date();
    tasks.forEach((t) => {
      if (!t.completed && t.dueDate) {
        const due = new Date(t.dueDate);
        const diff = due - now;
        if (diff < 0) {
          new Notification(`Task Overdue: ${t.text}`);
        } else if (diff <= 24 * 60 * 60 * 1000) {
          new Notification(`Task Due Soon: ${t.text} (Due ${t.dueDate})`);
        }
      }
    });
  }, [tasks, notify]);

  const addTask = (text, priority, dueDate) => {
    if (!text.trim()) return;
    setTasks([...tasks, {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      dueDate
    }]);
  };

  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const editTask = (id, newText, newPriority, newDueDate) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText, priority: newPriority, dueDate: newDueDate } : t));

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const reordered = Array.from(tasks);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    setTasks(reordered);
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div style={{ ...styles.container, background: darkMode ? "#1a1a1a" : "#fdfdfd", color: darkMode ? "#f0f0f0" : "#000" }}>
      <h1 style={styles.title}>Task Manager</h1>

      <div style={styles.topControls}>
        <button style={styles.modeBtn} onClick={() => setDarkMode(p => !p)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <button style={styles.modeBtn} onClick={() => setNotify(p => !p)}>
          Notifications: {notify ? "On" : "Off"}
        </button>
      </div>

      <TaskInput addTask={addTask} />

      <div style={styles.filters}>
        <button style={styles.filterBtn} onClick={() => setFilter("all")}>All</button>
        <button style={styles.filterBtn} onClick={() => setFilter("completed")}>Completed</button>
        <button style={styles.filterBtn} onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <p style={{ textAlign: "center", marginTop: "10px" }}>
        {completedCount} of {tasks.length} tasks completed
      </p>

      <DragDropContext onDragEnd={onDragEnd}>
        <TaskList tasks={filteredTasks} toggleTask={toggleTask} deleteTask={deleteTask} editTask={editTask} darkMode={darkMode} />
      </DragDropContext>
    </div>
  );
}

const styles = {
  container: { maxWidth: "500px", margin: "50px auto", padding: "20px", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", fontFamily: "Arial, sans-serif", minHeight: "80vh" },
  title: { textAlign: "center", marginBottom: "10px" },
  topControls: { display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px" },
  modeBtn: { padding: "6px 12px", borderRadius: "6px", border: "none", cursor: "pointer", background: "#007bff", color: "#fff", fontWeight: "bold" },
  filters: { display: "flex", justifyContent: "center", gap: "10px", marginBottom: "10px" },
  filterBtn: { padding: "6px 12px", borderRadius: "6px", border: "none", cursor: "pointer", background: "#6c757d", color: "#fff", fontWeight: "bold" },
};

export default App;

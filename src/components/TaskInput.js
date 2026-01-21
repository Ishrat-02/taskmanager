import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(text, priority, dueDate);
    setText(""); setPriority("Low"); setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Task" style={styles.input} />
      <select value={priority} onChange={(e) => setPriority(e.target.value)} style={styles.select}>
        <option>Low</option><option>Medium</option><option>High</option>
      </select>
      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={styles.date} />
      <button type="submit" style={styles.button}>Add</button>
    </form>
  );
}

const styles = {
  form: { display: "flex", gap: "5px", marginBottom: "20px" },
  input: { flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid #ccc", outline: "none" },
  select: { padding: "8px", borderRadius: "6px", border: "1px solid #ccc", outline: "none" },
  date: { padding: "8px", borderRadius: "6px", border: "1px solid #ccc", outline: "none" },
  button: { padding: "8px 12px", border: "none", background: "#28a745", color: "#fff", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
};

export default TaskInput;

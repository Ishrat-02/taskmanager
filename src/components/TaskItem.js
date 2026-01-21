import React, { useState, useRef, useEffect } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { motion } from "framer-motion";

function TaskItem({ task, index, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editDueDate, setEditDueDate] = useState(task.dueDate);
  const inputRef = useRef(null);

  useEffect(() => { if (isEditing) inputRef.current.focus(); }, [isEditing]);

  const handleEditSubmit = () => {
    if (editText.trim()) editTask(task.id, editText, editPriority, editDueDate);
    setIsEditing(false);
  };

  // ✅ Correctly inside the component
  const priorityColors = { Low: "#28a745", Medium: "#fd7e14", High: "#dc3545" };
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
  const backgroundColor = isOverdue ? "#ffe5e5" : "#f8f9fa";

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <motion.li
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            ...styles.item,
            borderLeft: `6px solid ${priorityColors[task.priority]}`,
            background: backgroundColor,
            ...provided.draggableProps.style
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
          
          {isEditing ? (
            <input
              ref={inputRef}
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={handleEditSubmit}
              onKeyDown={(e) => e.key === "Enter" && handleEditSubmit()}
              style={styles.editInput}
            />
          ) : (
            <span
              onDoubleClick={() => setIsEditing(true)}
              style={{
                ...styles.text,
                textDecoration: task.completed ? "line-through" : "none",
                color: isOverdue ? "#dc3545" : task.completed ? "#888" : "#000",
              }}
            >
              {task.text} {task.dueDate && <small>({task.dueDate})</small>}
            </span>
          )}

          {isEditing && (
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              style={styles.select}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          )}

          <button style={styles.delete} onClick={() => deleteTask(task.id)}>Delete</button>
        </motion.li>
      )}
    </Draggable>
  );
}

const styles = {
  item: { display: "flex", alignItems: "center", padding: "10px", marginBottom: "8px", borderRadius: "8px", transition: "all 0.2s ease" },
  text: { flex: 1, marginLeft: "10px", cursor: "pointer" },
  delete: { padding: "4px 10px", border: "none", background: "#dc3545", color: "#fff", cursor: "pointer", borderRadius: "6px", fontWeight: "bold" },
  editInput: { flex: 1, marginLeft: "10px", padding: "6px 8px", borderRadius: "6px", border: "1px solid #ccc", outline: "none" },
  select: { marginLeft: "10px", padding: "4px 6px", borderRadius: "6px", border: "1px solid #ccc", outline: "none" },
};

export default TaskItem;

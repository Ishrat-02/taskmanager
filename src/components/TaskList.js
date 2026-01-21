import React from "react";
import TaskItem from "./TaskItem";
import { Droppable } from "@hello-pangea/dnd";

function TaskList({ tasks, toggleTask, deleteTask, editTask }) {
  if (tasks.length === 0) return <p style={{ textAlign: "center" }}>No tasks yet</p>;

  return (
    <Droppable droppableId="taskList">
      {(provided) => (
        <ul
          style={styles.list}
          {...provided.droppableProps}
          ref={provided.innerRef}
        >
          {tasks.map((task, index) => (
            <TaskItem
              key={task.id}
              task={task}
              index={index}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              editTask={editTask}
            />
          ))}
          {provided.placeholder}
        </ul>
      )}
    </Droppable>
  );
}

const styles = {
  list: { listStyle: "none", padding: 0 },
};

export default TaskList;

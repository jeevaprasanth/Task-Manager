import React, { useState, useEffect } from "react";

function TaskItem({ task, deleteTask, updateTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    if (task.dueDate === today && !task.completed) {
      alert(`Reminder: "${task.title}" is due today!`);
    }
  }, [task]);

  const handleChange = (e) => {
    setEditedTask({ ...editedTask, [e.target.name]: e.target.value });
  };

  const saveUpdate = () => {
    updateTask(editedTask);
    setIsEditing(false);
  };

  return (
    <div className={`card mb-3 ${task.completed ? "border-success" : ""}`}>
      <div className="card-body">

        {isEditing ? (
          <>
            <input
              className="form-control mb-2"
              name="title"
              value={editedTask.title}
              onChange={handleChange}
            />

            <textarea
              className="form-control mb-2"
              name="desc"
              value={editedTask.desc}
              onChange={handleChange}
            />

            <input
              className="form-control mb-2"
              name="assignedTo"
              value={editedTask.assignedTo}
              onChange={handleChange}
              placeholder="Assign To"
            />

            <input
              type="date"
              className="form-control mb-2"
              name="dueDate"
              value={editedTask.dueDate}
              onChange={handleChange}
            />

            <button className="btn btn-success me-2" onClick={saveUpdate}>
              Save
            </button>
            <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <h5 className={task.completed ? "text-decoration-line-through" : ""}>
              {task.title}
            </h5>
            <p>{task.desc}</p>
            <p><b>Assigned To:</b> {task.assignedTo || "Self"}</p>
            <p><b>Due Date:</b> {task.dueDate}</p>
            <p>
              <b>Status:</b>{" "}
              <span className={task.completed ? "text-success" : "text-warning"}>
                {task.completed ? "Completed" : "Pending"}
              </span>
            </p>

            <button
              className="btn btn-success me-2"
              onClick={() => updateTask({ ...task, completed: !task.completed })}
            >
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button className="btn btn-primary me-2" onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button className="btn btn-danger" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;

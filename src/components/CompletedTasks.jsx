import React, { useEffect, useState } from "react";

function CompletedTasks() {
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const completed = savedTasks.filter(task => task.completed === true);
    setCompletedTasks(completed);
  }, []);

  return (
    <div>
      <h3 className="mb-3 p-5">✅ Completed Tasks</h3>

      {completedTasks.length === 0 ? (
        <p className="text-muted">No completed tasks yet</p>
      ) : (
        completedTasks.map(task => (
          <div key={task.id} className="card p-3 mb-2 shadow-sm">
            <h5>{task.title}</h5>
            <p className="mb-1">{task.desc}</p>
            <small>
              Assigned to: <b>{task.assignedTo}</b>
            </small>
            <br />
            <small>
              Due Date: <b>{task.dueDate}</b>
            </small>

            <span className="badge bg-success mt-2">
              Completed
            </span>
          </div>
        ))
      )}
    </div>
  );
}

export default CompletedTasks;

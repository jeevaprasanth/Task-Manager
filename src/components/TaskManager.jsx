import React, { useEffect, useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([]);

  // form states
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");

  /* -------- LOAD -------- */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  /* -------- SAVE -------- */
 useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  /* -------- ADD / UPDATE -------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE TASK
      setTasks(
        tasks.map((t) =>
          t.id === editId
            ? { ...t, title, desc, assignedTo, dueDate }
            : t
        )
      );
      setEditId(null);
    } else {
      // ADD TASK
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          title,
          desc,
          assignedTo,
          dueDate,
          completed: false,
        },
      ]);
    }

    clearForm();
  };

  const clearForm = () => {
    setTitle("");
    setDesc("");
    setAssignedTo("");
    setDueDate("");
  };

  /* -------- EDIT -------- */
  const editTask = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setDesc(task.desc);
    setAssignedTo(task.assignedTo);
    setDueDate(task.dueDate);
  };

  /* -------- COMPLETE -------- */
  const completeTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: true } : t
      )
    );
  };

  /* -------- DELETE -------- */
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const totalTasks = tasks.length;
const completedTasks = tasks.filter(t => t.completed).length;

const progress =
  totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  
<div className="mb-4">
  <p className="mb-1">
    Progress: <b>{completedTasks}</b> / <b>{totalTasks}</b> tasks completed
  </p>

  <div className="progress" style={{ height: "22px" }}>
    <div
      className="progress-bar bg-success"
      role="progressbar"
      style={{ width: `${progress}%` }}
      aria-valuenow={progress}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      {progress}%
    </div>
  </div>
</div>


  /* -------- FILTER -------- */
  const filteredTasks =
    filter === "all"
      ? tasks
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks.filter((t) => !t.completed);

  return (
    <div>
      <h3 className="p-5 mb-0">➕ Task Manager</h3>

      {/* ---------- FORM ---------- */}
      <form className="card p-3 mb-4" onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Assign To"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        />

        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <input
          type="date"
          className="form-control mb-2"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <button className="btn btn-primary">
          {editId ? "Update Task" : "Add Task"}
        </button>
      </form>


      {/* ---------- FILTER ---------- */}
      <div className="mb-3">
        <button className="btn btn-secondary me-2" onClick={() => setFilter("all")}>
          All
        </button>
        <button className="btn btn-warning me-2" onClick={() => setFilter("pending")}>
          Pending
        </button>
        <button className="btn btn-success" onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      {/* ---------- LIST ---------- */}
      {filteredTasks.length === 0 && (
        <p className="text-center">No Tasks Found</p>
      )}

      {filteredTasks.map((task) => (
        <div
          key={task.id}
          className={`card p-3 mb-2 ${
            task.completed ? "border-success" : ""
          }`}
        >
          <h5>{task.title}</h5>
          <p>{task.desc}</p>

          <small><b>Assigned:</b> {task.assignedTo || "N/A"}</small><br />
          <small><b>Due:</b> {task.dueDate}</small>

         {task.completed && (
  <p className="text-success mt-2 fw-bold">
    ✅ Task Completed
  </p>
)}


         <div className="mt-2">
  {!task.completed && (
    <>
      <button
        className="btn btn-sm btn-outline-primary me-2"
        onClick={() => editTask(task)}
      >
        Edit
      </button>

      <button
        className="btn btn-sm btn-outline-success me-2"
        onClick={() => completeTask(task.id)}
      >
        Mark Complete
      </button>

      <button
        className="btn btn-sm btn-outline-danger"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </>
  )}
</div>
        </div>
      ))}
    </div>
  );
}

export default TaskManager;

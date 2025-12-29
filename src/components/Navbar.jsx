import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar({ darkMode, toggleDark }) {
  const location = useLocation();
  const [completedCount, setCompletedCount] = useState(0);

  // 🔔 Get completed task count
  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const completedCount = tasks.filter(t => t.completed).length;

  }, [location]);

  const navItemClass = (path) =>
    `nav-link ${location.pathname === path ? "active fw-bold" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 fixed-top">

      {/* BRAND */}
      <Link className="navbar-brand fw-bold" to="/">
        TaskManager
      </Link>

      {/* TOGGLER */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* MENU */}
      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav ms-auto flex-column flex-lg-row gap-lg-2 mt-3 mt-lg-0 text-lg-end">

          <li className="nav-item">
            <Link className={navItemClass("/")} to="/">
              🏠 Dashboard
            </Link>
          </li>

          <li className="nav-item position-relative">
            <Link className={navItemClass("/tasks")} to="/tasks">
              🔔 Notifications
              {completedCount > 0 && (
                <span className="badge bg-danger ms-1">
                  {completedCount}
                </span>
              )}
            </Link>
          </li>

          <li className="nav-item">
            <Link className={navItemClass("/tasks")} to="/tasks">
              ✅ Completed Tasks
              {completedCount > 0 && (
                <span className="badge bg-success ms-1">
                  {completedCount}
                </span>
              )}
            </Link>
          </li>

          <li className="nav-item">
            <Link className={navItemClass("/")} to="/">
              ➕ Add Task
            </Link>
          </li>

          {/* 🌙 DARK MODE */}
          <li className="nav-item">
            <button
              className="nav-link btn btn-link text-start text-lg-end w-100"
              onClick={toggleDark}
            >
              🌙 {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </li>

          {/* 👤 PROFILE – LAST / RIGHT CORNER */}
          <li className="nav-item">
            <Link
              className={`${navItemClass("/profile")} fw-bold`}
              to="/profile"
            >
              👤 Profile
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

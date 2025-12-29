import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import TaskManager from "./components/TaskManager";
import CompletedTasks from "./components/CompletedTasks";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  /* 🔐 Firebase Auth Listener */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

   /* 🌙 APPLY DARK MODE TO BODY */
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);


  /* 🚪 Logout */
 const logout = async () => {
  try {
    await signOut(auth);

    // 🔥 Clear local cache
    localStorage.clear();

    // 🔥 Force refresh to reset UI
    window.location.href = "/profile";
  } catch (err) {
    console.error("Logout error", err);
  }
};

  return (
   <>
      <Navbar
        darkMode={darkMode}
        toggleDark={() => setDarkMode(!darkMode)}
      />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<TaskManager />} />
          <Route path="/tasks" element={<CompletedTasks />} />
          <Route path="/profile" element={<Profile user={user} logout={logout} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;

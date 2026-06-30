import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

// Auth Pages
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

// Dashboards
import StudentDashboard from "./pages/StudentDashboard.jsx";
import StaffDashboard from "./pages/StaffDashboard.jsx";

// Module Pages (Student)
import NotesPage from "./pages/NotesPage.jsx";
import ManualPage from "./pages/ManualPage.jsx";
import TimetablePage from "./pages/TimetablePage.jsx";
import QuestionBankPage from "./pages/QuestionBankPage.jsx";
import SyllabusPage from "./pages/SyllabusPage.jsx";
import ExamSchedulePage from "./pages/ExamSchedulePage.jsx";

// Protected Route wrapper
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark class to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <Router>
      {/* Global Wrapper */}
      <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* ✅ Navbar added here */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home darkMode={darkMode} setDarkMode={setDarkMode} />} />
          <Route path="/about" element={<About darkMode={darkMode} setDarkMode={setDarkMode} />} />
          <Route path="/contact" element={<Contact darkMode={darkMode} setDarkMode={setDarkMode} />} />

          {/* Auth Pages */}
          <Route path="/login/:role" element={<Login />} />
          <Route path="/signup/:role" element={<Signup />} />

          {/* Protected Student Dashboard */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* Student Modules */}
          <Route
            path="/student/notes"
            element={
              <ProtectedRoute role="student">
                <NotesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/manual"
            element={
              <ProtectedRoute role="student">
                <ManualPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/timetable"
            element={
              <ProtectedRoute role="student">
                <TimetablePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/questionbank"
            element={
              <ProtectedRoute role="student">
                <QuestionBankPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/syllabus"
            element={
              <ProtectedRoute role="student">
                <SyllabusPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/examschedule"
            element={
              <ProtectedRoute role="student">
                <ExamSchedulePage />
              </ProtectedRoute>
            }
          />

          {/* Staff Dashboard */}
          <Route
            path="/staff/dashboard"
            element={
              <ProtectedRoute role="staff">
                <StaffDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="p-10 text-center text-2xl">
                Page Not Found
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
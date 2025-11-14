import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle"; // 🌙 floating theme switch

// Inner App component (uses AuthContext safely)
function AppContent() {
  const { user, isLoggedIn, logout } = useAuth();

  return (
    <>
      {/* 🧭 Navbar stays fixed at top */}
      <Navbar isLoggedIn={isLoggedIn} user={user} onLogout={logout} />

      {/* ✅ Remove the gradient wrapper and let body background handle parchment */}
      <div className="min-h-screen pt-20 text-gray-800 dark:text-white transition-colors duration-700">
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
              <ProtectedRoute>
              <Profile />
              </ProtectedRoute>
      }
      />
      <Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>
          </Routes>
        </main>
      </div>

      {/* 🌗 Floating Theme Toggle Button */}
      <ThemeToggle />
    </>
  );
}

// Main wrapper with providers
export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}

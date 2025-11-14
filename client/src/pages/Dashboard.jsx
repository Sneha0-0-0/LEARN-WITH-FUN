import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import VideoCard from "../components/VideoCard";
import axios from "axios";

export default function Dashboard() {
  const { user, isLoggedIn } = useAuth();
  const [progress, setProgress] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn || !user?._id) return;

    fetch(`http://localhost:5000/api/courses/dashboard/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
        setProgress(data.progress || 0);
        setAchievements(data.achievements || []);
        setCourses(data.courses || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Dashboard fetch error:", err);
        setLoading(false);
      });
  }, [user, isLoggedIn]);

  if (!isLoggedIn)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center text-xl">
        <p className="mb-4">You must be logged in to access the dashboard.</p>
        <Link
          to="/login"
          className="bg-brown text-white px-4 py-2 rounded hover:bg-brown-dark transition"
        >
          Go to Login
        </Link>
      </div>
    );

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-lg">
        Loading your dashboard...
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-6 text-gray-900 dark:text-brown-light transition-colors duration-500">
      <h1 className="text-4xl font-bold mb-2">
        Welcome back,{" "}
        <span className="text-brown dark:text-[#f5e3c3]">{user?.name}</span>!
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-10">
        Continue your learning journey with fun and progress.
      </p>

      {/* 📊 Progress Section */}
      <div className="bg-white dark:bg-[#4a2d1a]/80 rounded-xl shadow-lg p-6 w-full max-w-4xl mb-8 transition">
        <h2 className="text-2xl font-semibold mb-4 text-center text-brown-light dark:text-[#f5e3c3]">
          Overall Progress
        </h2>
        <div className="w-full bg-[#d7bfa3] dark:bg-[#5a3a23] rounded-full h-6 overflow-hidden shadow-inner">
          <div
            className="bg-[#8b4513] dark:bg-[#e6b17e] h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>
      </div>

      {/* 🏅 Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-8">
        {achievements.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-[#f8e5c5] text-lg font-medium">
            No achievements yet. Keep learning!
          </p>
        ) : (
          achievements.map((a, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-brown rounded-xl shadow-md p-4 flex flex-col items-center text-center hover:scale-105 transition-transform"
            >
              <div className="text-4xl mb-2">{a.icon}</div>
              <h3 className="font-semibold">{a.title}</h3>
            </div>
          ))
        )}
      </div>

      {/* 📘 Enrolled Courses */}
      <div className="bg-white dark:bg-brown rounded-xl shadow-lg p-6 w-full max-w-5xl mb-8 transition">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Your Enrolled Courses
        </h2>
        {courses.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-[#f8e5c5] text-lg font-medium">
            No courses enrolled yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <VideoCard
                key={course._id}
                title={course.title}
                description={course.description}
                videoUrl={course.videoUrl}
                progress={course.progress}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

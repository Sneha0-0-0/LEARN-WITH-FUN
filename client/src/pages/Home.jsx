import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import VideoCard from "../components/VideoCard";

export default function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  return (
    <div className="min-h-screen bg-[#fff9f2] dark:bg-[#2b1a10] p-8 transition">
      {/* 🏠 Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-brown dark:text-[#f5e3c3] mb-4">
          Welcome to Learn With Fun 🎓
        </h1>
        <p className="text-gray-700 dark:text-[#f1d6a9] text-lg max-w-2xl mx-auto">
          Explore engaging courses for kids, teens, and adults — learn and grow at your own pace!
        </p>

        <Link
          to="/courses"
          className="mt-6 inline-block bg-[#8b4513] text-white dark:bg-[#e6b17e] dark:text-[#3a2312]
            px-6 py-3 rounded-lg font-semibold shadow hover:scale-105 transition-transform"
        >
          Browse All Courses →
        </Link>
      </div>

      {/* 🎥 Featured Courses */}
      <h2 className="text-3xl font-bold text-center mb-6 text-brown dark:text-[#f5e3c3]">
        Featured Courses
      </h2>

      {courses.length === 0 ? (
        <p className="text-center text-gray-600 dark:text-[#f1d6a9]">
          Loading courses...
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.slice(0, 6).map((course) => (
            <VideoCard key={course._id} {...course} />
          ))}
        </div>
      )}
    </div>
  );
}

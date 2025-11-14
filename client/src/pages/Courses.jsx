import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-lg text-gray-600 dark:text-[#f5e3c3]">
        Loading courses...
      </div>
    );
  }

  // 🧠 Group courses by category
  const groupedCourses = courses.reduce((acc, course) => {
    const cat = course.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(course);
    return acc;
  }, {});

  return (
    <div className="min-h-screen p-8 bg-[#fdf7ef] dark:bg-[#2b1a10] transition-colors">
      <h1 className="text-4xl font-bold text-center mb-10 text-[#8b4513] dark:text-[#e6b17e]">
        🎓 Explore Courses
      </h1>

      {Object.keys(groupedCourses).length === 0 ? (
        <p className="text-center text-gray-600 dark:text-[#f1d6a9] text-lg">
          No courses available right now.
        </p>
      ) : (
        Object.entries(groupedCourses).map(([category, list]) => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#7a3e16] dark:text-[#f1c088] border-b-2 border-[#d4a373] dark:border-[#805b3b] pb-2">
              {category} Courses
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {list.map((course) => (
                <VideoCard
  key={course._id}
  _id={course._id}
  title={course.title}
  description={course.description}
  progress={course.progress || 0}
  videoUrl={course.videoUrl}
/>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

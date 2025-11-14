import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/courses/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch course");
        return res.json();
      })
      .then((data) => {
        setCourse(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching course:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  // ✅ Auto progress update on video complete
  useEffect(() => {
    if (!course || !course.videoUrl) return;

    // Load the YouTube IFrame Player API
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScript = document.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(tag, firstScript);

    let player;

    window.onYouTubeIframeAPIReady = function () {
      const videoId = extractVideoId(course.videoUrl);
      player = new window.YT.Player("yt-player", {
        videoId: videoId,
        events: {
          onStateChange: async (event) => {
            // 0 = ended
            if (event.data === window.YT.PlayerState.ENDED) {
              console.log("🎬 Video finished — updating progress...");

              try {
                const res = await fetch(
                  `http://localhost:5000/api/courses/progress/${course._id}`,
                  {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      userId: user?._id,
                      progress: Math.min((course.progress || 0) + 20, 100),
                    }),
                  }
                );

                const data = await res.json();
                if (res.ok) {
                  alert("✅ Progress updated!");
                  setCourse((prev) => ({
                    ...prev,
                    progress: Math.min((prev.progress || 0) + 20, 100),
                  }));
                } else {
                  console.error("Update failed:", data.message);
                }
              } catch (err) {
                console.error("Error updating progress:", err);
              }
            }
          },
        },
      });
    };

    return () => {
      window.onYouTubeIframeAPIReady = null;
      if (player && player.destroy) player.destroy();
    };
  }, [course, user]);

  if (loading)
    return <div className="flex items-center justify-center min-h-screen text-lg">Loading...</div>;

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen text-red-600">
        Error: {error}
      </div>
    );

  if (!course) return <div className="text-center mt-20">Course not found.</div>;

  return (
    <div className="min-h-screen p-8 bg-[#fff9f2] dark:bg-[#2b1a10] transition">
      <Link to="/courses" className="text-[#8b4513] font-semibold hover:underline mb-4 inline-block">
        ← Back to Courses
      </Link>

      <div className="bg-white dark:bg-[#3b2414] rounded-xl shadow-xl p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
        <p className="text-gray-700 mb-6">{course.description}</p>

        {/* 🎥 Auto-progress YouTube video */}
        {course.videoUrl ? (
          <div className="relative w-full aspect-video mb-6">
            <div id="yt-player"></div>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-500 bg-[#f7e7d1] rounded-xl">
            🎞️ Video not available
          </div>
        )}

        {/* 📊 Progress */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold mb-2">Progress</h3>
          <div className="w-full bg-[#e2c8a2] rounded-full h-4 overflow-hidden shadow-inner">
            <div
              className="bg-[#8b4513] h-4 rounded-full transition-all duration-500"
              style={{ width: `${course.progress || 0}%` }}
            ></div>
          </div>
          <p className="text-sm mt-1">{course.progress || 0}% complete</p>
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:scale-105 transition-transform"
          >
            ← Back
          </button>

          <button
            onClick={async () => {
              if (!isLoggedIn) {
                alert("Please log in to enroll in this course.");
                navigate("/login");
                return;
              }

              const res = await fetch(
                `http://localhost:5000/api/courses/enroll/${id}`,
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ userId: user._id }),
                }
              );

              const data = await res.json();
              if (res.ok) alert("✅ Enrolled successfully!");
              else alert(data.message || "Enrollment failed");
            }}
            className="bg-[#8b4513] text-white font-semibold py-2 px-6 rounded-lg hover:scale-105 transition-transform"
          >
            🎓 Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ✅ Extract YouTube video ID
function extractVideoId(url) {
  if (!url) return "";
  const match = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})(?:\?|&|$)/);
  return match ? match[1] : "";
}

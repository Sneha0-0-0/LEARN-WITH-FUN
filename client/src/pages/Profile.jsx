import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [achievements, setAchievements] = useState([]);

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) navigate("/login");
  }, [isLoggedIn, navigate]);

  // Dummy sample data (later, this will come from backend)
  useEffect(() => {
    if (user) {
      // Example: generate a random progress for demo
      setProgress(70);
      setAchievements([
        { title: "First Steps", desc: "Completed first course module" },
        { title: "Quiz Master", desc: "Scored 90%+ in a quiz" },
        { title: "Consistent Learner", desc: "Logged in 5 days in a row" },
      ]);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-10 bg-brown-light dark:bg-brown-dark text-gray-900 dark:text-white transition-colors duration-500">
      <div className="bg-white/80 dark:bg-[#3b2416]/80 backdrop-blur-md shadow-xl rounded-2xl p-8 w-[90%] max-w-3xl border border-brown-700">
        <h1 className="text-4xl font-bold text-center mb-6 text-[#6b2d16] dark:text-[#f5e3c3]">
          My Profile
        </h1>

        {/* User Info */}
        <div className="bg-[#f8e9d0]/70 dark:bg-[#2b1d12]/70 p-6 rounded-xl mb-8 shadow-inner">
          <p className="text-lg mb-2">
            <strong>Name:</strong> {user?.name || "N/A"}
          </p>
          <p className="text-lg mb-2">
            <strong>Email:</strong> {user?.email || "N/A"}
          </p>
          <p className="text-lg mb-2">
            <strong>Role:</strong> {user?.role || "Student"}
          </p>
        </div>

        {/* Progress Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#6b2d16] dark:text-[#f5e3c3]">
            Learning Progress
          </h2>
          <div className="w-full bg-[#e6ccb2]/60 dark:bg-[#5a3b27]/60 rounded-full h-6 overflow-hidden">
            <div
              className="bg-[#6b2d16] dark:bg-[#d7b47b] h-6 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center mt-2 text-[#6b2d16] dark:text-[#f5e3c3]">
            {progress}% completed
          </p>
        </div>

        {/* Achievements */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-[#6b2d16] dark:text-[#f5e3c3]">
            Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {achievements.map((a, index) => (
              <div
                key={index}
                className="bg-[#f8e9d0]/70 dark:bg-[#2b1d12]/70 border border-[#6b2d16]/30 dark:border-[#f5e3c3]/30 p-4 rounded-xl shadow hover:scale-105 transition-transform duration-300"
              >
                <h3 className="text-lg font-bold text-[#6b2d16] dark:text-[#f5e3c3]">
                  🏆 {a.title}
                </h3>
                <p className="text-sm text-gray-800 dark:text-gray-300 mt-1">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <button
            onClick={handleLogout}
            className="bg-[#6b2d16] hover:bg-[#4e1f0f] dark:bg-[#d7b47b] dark:hover:bg-[#c49b68] text-white dark:text-[#2b1d12] font-semibold py-2 px-6 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

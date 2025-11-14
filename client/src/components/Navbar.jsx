import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isLoggedIn, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-[#8b4513] dark:bg-[#3b2414] text-white p-4 shadow-lg flex justify-between items-center">
      {/* 🌟 Brand / Logo */}
      <Link
        to="/"
        className="text-2xl font-bold tracking-wide hover:text-[#f5e3c3] transition"
      >
        Learn With Fun 🎓
      </Link>

      {/* 🔗 Navigation Links */}
      <div className="flex items-center space-x-6 text-lg">
        <Link
          to="/"
          className="hover:text-[#f5e3c3] transition-colors"
        >
          Home
        </Link>

        <Link
          to="/courses"
          className="hover:text-[#f5e3c3] transition-colors"
        >
          Courses
        </Link>

        {isLoggedIn && (
          <>
            <Link
              to="/dashboard"
              className="hover:text-[#f5e3c3] transition-colors"
            >
              Dashboard
            </Link>

            <Link
              to="/profile"
              className="hover:text-[#f5e3c3] transition-colors"
            >
              Profile
            </Link>
          </>
        )}

        {!isLoggedIn ? (
          <Link
            to="/login"
            className="bg-[#e6b17e] text-[#3b2414] px-4 py-1 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Login
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-[#e6b17e] text-[#3b2414] px-4 py-1 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

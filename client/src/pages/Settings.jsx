import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Settings() {
  const { user, updateProfile, deleteAccount } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!user?._id) return alert("User not found!");
    setLoading(true);
    const result = await updateProfile(user._id, form);
    setLoading(false);
    if (!result.success) alert(result.message);
  };

  const handleDelete = async () => {
    if (window.confirm("⚠️ Are you sure you want to delete your account? This cannot be undone.")) {
      await deleteAccount(user._id);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div
        className="w-full max-w-3xl bg-white/90 dark:bg-[#3b2a1a]/80 
        backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-brown-light dark:border-brown-dark"
      >
        <h1 className="text-4xl font-extrabold text-center mb-8 text-[#6b2d16] dark:text-[#d9bfa5]">
          ⚙️ Account Settings
        </h1>

        {/* Update Form */}
        <form onSubmit={handleUpdate} className="space-y-6">
          {/* Name Field */}
          <div>
            <label className="block text-lg font-semibold mb-2 text-[#6b2d16] dark:text-[#e7cbb3]">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border border-brown-light px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown text-[#6b2d16]"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-lg font-semibold mb-2 text-[#6b2d16] dark:text-[#e7cbb3]">
              New Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter new password"
              className="w-full border border-brown-light px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown text-[#6b2d16]"
            />
          </div>

          {/* Save Changes Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brown text-white py-3 rounded-lg font-semibold hover:bg-brown-dark transition"
          >
            {loading ? "Updating..." : "💾 Save Changes"}
          </button>
        </form>

        {/* Divider */}
        <hr className="my-8 border-t border-brown-light dark:border-[#4d3724]" />

        {/* Danger Zone */}
        <div className="text-center">
          <h2 className="text-xl font-bold mb-3 text-[#6b2d16] dark:text-[#d9bfa5]">
            Danger Zone
          </h2>
          <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
            Deleting your account will permanently remove all your data.
          </p>
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition"
          >
            🗑️ Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { isLoggedIn, register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/dashboard");
    }
  }, [isLoggedIn, navigate]);

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(form.name, form.email, form.password);

    if (result.success) {
      window.location.href = "/login";
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-brown-light dark:bg-brown-dark text-gray-900 dark:text-white">
      <h1 className="text-3xl font-bold mb-6">Create Account</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-brown p-6 rounded-lg shadow-lg w-80"
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-3 border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown text-[#6b2d16] placeholder:text-[#6b2d16]/60 dark:placeholder:text-[#f5e3c3]/70 dark:text-[#f5e3c3]"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-3 border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown text-[#6b2d16] placeholder:text-[#6b2d16]/60 dark:placeholder:text-[#f5e3c3]/70 dark:text-[#f5e3c3]"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-4 border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown text-[#6b2d16] placeholder:text-[#6b2d16]/60 dark:placeholder:text-[#f5e3c3]/70 dark:text-[#f5e3c3]"
          required
        />

        <button
          type="submit"
          className="w-full bg-brown text-white py-2 rounded hover:bg-brown-dark transition"
        >
          Register
        </button>
      </form>

      <p className="mt-4">
        Already have an account?{" "}
        <a href="/login" className="text-blue-500 hover:underline">
          Login
        </a>
      </p>
    </div>
  );
}

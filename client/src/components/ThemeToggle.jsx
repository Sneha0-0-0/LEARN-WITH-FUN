import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
    <motion.button
        onClick={toggleTheme}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileTap={{ scale: 0.9 }}
        className={`fixed bottom-6 right-6 w-12 h-12 flex items-center justify-center rounded-full shadow-lg 
        transition-transform duration-200 hover:scale-110
        ${
            theme === "light"
            ? "bg-brown text-white"
            : "bg-brown-light text-brown-dark"
        }`}
        title="Toggle Theme"
    >
        {theme === "light" ? "🌙" : "☀️"}
    </motion.button>
    );
}

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, Menu, X } from "lucide-react";

function Header() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Close menu on route change or window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="bg-gray-50 dark:bg-black text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-800 shadow-md sticky top-0 z-50 transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold tracking-tight">
          My<span className="text-blue-500">Website</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-lg">
          <Link to="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-500 dark:hover:text-blue-400 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-blue-500 dark:hover:text-blue-400 transition">
            Contact
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center space-x-5">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-gray-400 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="text-yellow-400 w-6 h-6" /> : <Moon className="text-blue-500 w-6 h-6" />}
          </button>

          {/* Auth Buttons (hidden on mobile) */}
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-600 hidden md:inline"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition dark:bg-blue-600 dark:hover:bg-blue-700 hidden md:inline"
          >
            Sign Up
          </Link>

          {/* Hamburger Menu Button (mobile only) */}
          <button
            className="md:hidden p-2 rounded-full border border-gray-400 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-gray-800 px-8 py-4 space-y-4">
          <Link
            to="/"
            className="block text-lg hover:text-blue-500 dark:hover:text-blue-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block text-lg hover:text-blue-500 dark:hover:text-blue-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/contact"
            className="block text-lg hover:text-blue-500 dark:hover:text-blue-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            to="/login"
            className="block px-4 py-2 rounded-lg border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="block px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition dark:bg-blue-600 dark:hover:bg-blue-700"
            onClick={() => setMenuOpen(false)}
          >
            Sign Up
          </Link>
        </div>
      )}
    </header>
  );
}

export default Header;
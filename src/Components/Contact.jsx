import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center px-6 py-20 overflow-hidden transition-colors duration-500">

      {/* 🔹 Animated Title */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-6 text-center text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        Get in <span className="text-blue-500 dark:text-blue-400">Touch</span>
      </motion.h1>

      {/* 🔹 Subtitle */}
      <motion.p
        className="text-lg md:text-xl text-center max-w-2xl mb-12 text-gray-600 dark:text-gray-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Have a question or want to work together? Drop us a message, and we’ll get back to you quickly. 💬
      </motion.p>

      {/* 🔹 Contact Form Card */}
      <motion.div
        className="bg-white dark:bg-gray-800 shadow-2xl rounded-3xl p-10 w-full max-w-3xl border border-gray-100 dark:border-gray-700 backdrop-blur-lg transition-colors duration-500"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <form className="flex flex-col space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="input-field bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
          />
          <input
            type="email"
            placeholder="your@email.com"
            className="input-field bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
          />
          <textarea
            rows="5"
            placeholder="Write your message here..."
            className="input-field resize-none bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
          ></textarea>

          <motion.button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-3 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message ✉️
          </motion.button>
        </form>
      </motion.div>

      {/* 🔹 Contact Info */}
      <motion.div
        className="mt-16 flex flex-col md:flex-row items-center justify-center gap-10 text-gray-700 dark:text-gray-300 transition-colors duration-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <div className="text-center">
          <h3 className="text-lg font-semibold text-blue-500 dark:text-blue-400">📍 Location</h3>
          <p>Karachi, Pakistan</p>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-blue-500 dark:text-blue-400">📞 Phone</h3>
          <p>+92 300 1234567</p>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-blue-500 dark:text-blue-400">📧 Email</h3>
          <p>contact@mywebsite.com</p>
        </div>
      </motion.div>

      {/* 🔹 Footer */}
      <motion.div
        className="mt-20 text-gray-400 text-sm text-center dark:text-gray-500 transition-colors duration-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        © 2025 MyWebsite. Designed with ❤️ by You.
      </motion.div>
    </div>
  );
}

export default Contact;

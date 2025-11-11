import React from "react";
import { motion } from "framer-motion";

// Example: Add a premium font in your main CSS or _app.js
// @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');

function Section() {
  const features = [
    {
      icon: "🚀",
      title: "Cutting-Edge Technology",
      desc: "We use the latest tools and frameworks to deliver high-performance solutions.",
    },
    {
      icon: "🎨",
      title: "Elegant Design",
      desc: "Beautiful UI/UX that makes your users fall in love with your product.",
    },
    {
      icon: "⚡",
      title: "Fast & Scalable",
      desc: "Optimized for speed and scalability, handling heavy traffic effortlessly.",
    },
    {
      icon: "🔒",
      title: "Secure",
      desc: "We prioritize your security with best practices and encryption standards.",
    },
    {
      icon: "🌐",
      title: "Global Reach",
      desc: "Deploy anywhere in the world and reach your customers seamlessly.",
    },
    {
      icon: "📊",
      title: "Analytics & Insights",
      desc: "Make informed decisions with data-driven insights integrated into your app.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center px-6 py-16 relative overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Glassmorphism effect */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[80vw] h-[80vw] bg-gradient-to-br from-blue-400/20 to-purple-300/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tr from-pink-300/20 to-blue-200/10 rounded-full blur-2xl"></div>
      </div>

      {/* Title */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-4 text-center text-gray-900 dark:text-white drop-shadow-lg tracking-tight z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">Section</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-lg md:text-xl text-center max-w-3xl mb-12 text-gray-700 dark:text-gray-300 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        Discover features designed to impress. Each part of this section is crafted for
        performance, style, and impact.
      </motion.p>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full z-10">
        {features.map((item, idx) => (
          <motion.div
            key={idx}
            className="p-8 rounded-3xl bg-white/70 dark:bg-gray-800/80 shadow-2xl border border-gray-200 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx, duration: 0.5 }}
            whileHover={{ scale: 1.04, boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)" }}
          >
            {/* Animated border glow */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-blue-400 group-hover:to-pink-400 transition-all duration-500"></div>
            <div className="text-5xl mb-4 drop-shadow-lg">{item.icon}</div>
            <h3 className="text-2xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Call-to-Action */}
      <motion.button
        className="mt-16 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 text-white font-bold py-4 px-12 rounded-full shadow-xl hover:scale-105 transition-transform duration-300 text-xl z-10"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.97 }}
      >
        Get Started Today
      </motion.button>
    </div>
  );
}

export default Section;
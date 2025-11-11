import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Signup() {
  const handleSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("✅ Google Login Success:", decoded);
      alert(`Welcome ${decoded.name}!`);
    } catch (error) {
      console.error("❌ JWT Decode Error:", error);
    }
  };

  const handleError = () => {
    console.error("❌ Google Login Failed");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 dark:from-gray-900 dark:via-gray-800 dark:to-black transition-colors duration-500 relative overflow-hidden">
      {/* Background glow same */}
      <motion.div
        className="absolute inset-0 blur-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1 }}
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(59,130,246,0.4), transparent 60%), radial-gradient(circle at 80% 70%, rgba(236,72,153,0.4), transparent 60%)",
        }}
      />

      {/* Signup Card */}
      <motion.div
        className="relative z-10 w-full max-w-lg bg-white/10 dark:bg-gray-800/40 backdrop-blur-xl border border-white/20 dark:border-gray-700 shadow-2xl rounded-2xl p-10 transition-colors duration-500"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.h2
          className="text-4xl font-extrabold text-center mb-6 text-gray-900 dark:text-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Create an Account ✨
        </motion.h2>

        <motion.p
          className="text-center text-gray-600 dark:text-gray-400 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Join us and start your journey today 🚀
        </motion.p>

        {/* Form */}
        <form className="space-y-6">
          {["Full Name", "Email Address", "Password", "Confirm Password"].map(
            (label, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
              >
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {label}
                </label>
                <input
                  type={
                    label.toLowerCase().includes("password") ? "password" : "text"
                  }
                  placeholder={
                    label === "Full Name"
                      ? "John Doe"
                      : label === "Email Address"
                      ? "you@example.com"
                      : "••••••••"
                  }
                  className="w-full px-4 py-3 rounded-lg bg-white/70 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </motion.div>
            )
          )}

          {/* Terms */}
          <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <input type="checkbox" className="accent-blue-500" />
            <p>
              I agree to the{" "}
              <Link
                to="/terms"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Terms & Conditions
              </Link>
            </p>
          </div>

          {/* Sign Up Button */}
          <motion.button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Sign Up
          </motion.button>
        </form>

        {/* Divider */}
        <div className="mt-8 flex items-center justify-center">
          <div className="h-px bg-gray-300 dark:bg-gray-700 w-24"></div>
          <span className="mx-3 text-gray-500 dark:text-gray-400">or</span>
          <div className="h-px bg-gray-300 dark:bg-gray-700 w-24"></div>
        </div>

        {/* Google Login Button (Styled) */}
        <div className="mt-6 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector(".google-login-btn")?.click()}
            className="flex items-center justify-center gap-3 px-6 py-3 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 rounded-full shadow-md border border-gray-300 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google Icon"
              className="w-5 h-5"
            />
            <span className="font-medium text-sm">Sign up with Google</span>
          </motion.button>

          {/* Hidden Google Login Element */}
          <div className="hidden google-login-btn">
            <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
          </div>
        </div>

        {/* Already have account */}
        <p className="mt-6 text-center text-gray-700 dark:text-gray-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Signup;

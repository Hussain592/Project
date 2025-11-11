import React from "react";
import { Twitter, Facebook, Instagram, Github, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-black text-white py-16 mt-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* 🔹 Company Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-blue-500">MyWebsite</h2>
          <p className="text-gray-400 leading-relaxed">
            We craft digital experiences with creativity, performance, and precision. 
            Empowering businesses since 2025.
          </p>
        </div>

        {/* 🔹 Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            {["Services", "Portfolio", "Pricing", "Blog"].map((link, i) => (
              <li key={i}>
                <a
                  href="#"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* 🔹 Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-gray-400">
            <li>📍 Karachi, Pakistan</li>
            <li>📧 info@mywebsite.com</li>
            <li>📞 +92 300 1234567</li>
          </ul>
        </div>

        {/* 🔹 Newsletter + Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Stay Connected</h3>
          <div className="flex items-center mb-6">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-l-lg border border-gray-700 bg-transparent text-white flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-r-lg font-semibold transition">
              Subscribe
            </button>
          </div>

          {/* ✅ Real Social Media Links */}
          <div className="flex space-x-5">
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:scale-110 transition-transform"
            >
              <Twitter size={22} />
            </a>
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:scale-110 transition-transform"
            >
              <Facebook size={22} />
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:scale-110 transition-transform"
            >
              <Instagram size={22} />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:scale-110 transition-transform"
            >
              <Github size={22} />
            </a>
            <a
              href="mailto:info@mywebsite.com"
              className="text-yellow-400 hover:scale-110 transition-transform"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* 🔹 Bottom Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

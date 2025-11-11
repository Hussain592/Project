import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const team = [
  {
    name: "Ali Raza",
    role: "Frontend Developer",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sara Khan",
    role: "UI/UX Designer",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Ahmed Malik",
    role: "Backend Developer",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
  },
];

const stats = [
  { label: "Projects", value: 120 },
  { label: "Clients", value: 80 },
  { label: "Awards", value: 15 },
];

const testimonials = [
  {
    name: "John Doe",
    text: "Amazing team! They delivered our project on time and exceeded expectations.",
    img: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Jane Smith",
    text: "Creative and professional. Highly recommended for any digital work.",
    img: "https://randomuser.me/api/portraits/women/22.jpg",
  },
  {
    name: "Michael Lee",
    text: "Their attention to detail and design sense is top-notch.",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
  },
];

// Counter animation
function AnimatedCounter({ value }) {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    let totalMilSecDur = 1200;
    let incrementTime = (totalMilSecDur / end) * 2;
    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{count}</span>;
}

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 text-gray-800 dark:text-gray-100 flex flex-col items-center px-6 py-16 overflow-hidden transition-colors duration-500">

      {/* Hero Section */}
      <motion.div
        className="w-full flex flex-col items-center mb-16 relative"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-6xl md:text-7xl font-extrabold text-center mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          About <span className="text-blue-600 dark:text-blue-400">Us</span>
        </h1>
        <p className="text-xl md:text-2xl text-center max-w-2xl mb-8 text-gray-700 dark:text-gray-300">
          We are passionate developers creating elegant digital experiences with precision, performance, and creativity. 🚀
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 mt-2">
          <a href="#" className="text-blue-500 hover:text-blue-700 text-2xl transition"><FaFacebook /></a>
          <a href="#" className="text-blue-400 hover:text-blue-600 text-2xl transition"><FaTwitter /></a>
          <a href="#" className="text-blue-700 hover:text-blue-900 text-2xl transition"><FaLinkedin /></a>
          <a href="#" className="text-pink-500 hover:text-pink-700 text-2xl transition"><FaInstagram /></a>
        </div>

        {/* Animated Background */}
        <motion.div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[90vw] h-32 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 blur-2xl opacity-60"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        />
      </motion.div>

      {/* Stats Section */}
      <motion.div
        className="flex gap-10 mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-xl shadow-lg px-10 py-8 flex flex-col items-center">
            <span className="text-4xl font-extrabold text-blue-500 mb-2">
              <AnimatedCounter value={stat.value} />
            </span>
            <span className="text-lg font-semibold text-gray-600 dark:text-gray-300">{stat.label}</span>
          </div>
        ))}
      </motion.div>

      {/* Team Section */}
      <motion.div
        className="mb-20 w-full max-w-5xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-blue-500">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 flex flex-col items-center hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.5 }}
            >
              <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full mb-4 border-4 border-blue-400 shadow-md" />
              <h3 className="text-xl font-bold text-blue-600 mb-1">{member.name}</h3>
              <p className="text-gray-600 dark:text-gray-300">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Testimonials Slider */}
      <motion.div
        className="mb-20 w-full max-w-3xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-purple-500">What Our Clients Say</h2>
        <Swiper
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000 }}
          modules={[Autoplay]}
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 flex flex-col items-center">
                <img src={t.img} alt={t.name} className="w-16 h-16 rounded-full mb-4 border-2 border-purple-400" />
                <p className="text-lg italic text-gray-700 dark:text-gray-300 mb-3">"{t.text}"</p>
                <span className="font-semibold text-purple-600">{t.name}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* Mission Section */}
      <motion.div
        className="mt-10 w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-10"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.6, ease: 'easeInOut' }}
      >
        <motion.img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
          alt="Team"
          className="rounded-2xl shadow-xl w-full md:w-1/2 object-cover dark:brightness-75"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4 text-blue-500">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            Our mission is to empower businesses with creative technology that inspires people, drives innovation, and transforms the digital world.
          </p>
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        className="mt-20 mb-10 w-full max-w-2xl bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow-xl p-10 flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h3 className="text-2xl font-bold text-white mb-3">Ready to work with us?</h3>
        <p className="text-white mb-6 text-center">
          Contact us today and let's build something amazing together!
        </p>
        <a
          href="mailto:info@mywebsite.com"
          className="bg-white text-blue-600 font-bold px-6 py-3 rounded-full shadow hover:bg-blue-100 transition"
        >
          Contact Us
        </a>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="mt-10 text-gray-400 text-sm dark:text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        © 2025 MyWebsite. All rights reserved.
      </motion.div>
    </div>
  );
}

export default About;

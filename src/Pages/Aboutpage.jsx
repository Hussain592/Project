import React from "react";
import Header from "../Components/Header";
import About from "../Components/About";
import Footer from "../Components/Footer";

function AboutPage({ darkMode, setDarkMode }) {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white transition-colors duration-500">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <About />
      <Footer />
    </div>
  );
}

export default AboutPage;

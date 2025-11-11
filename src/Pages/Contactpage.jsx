import React from "react";
import Header from "../Components/Header";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";

function ContactPage({ darkMode, setDarkMode }) {
  return (
    <div className="transition-colors duration-500 bg-white dark:bg-black text-black dark:text-white">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Contact />
      <Footer />
    </div>
  );
}

export default ContactPage;

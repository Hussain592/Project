import React from "react";
import Header from "./Header";
import About from "./About";
import Section from "./Section";
import Contact from "./Contact";
import Footer from "./Footer";
import Shall from "./Shall";


function Home() {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white transition-colors duration-500">
      <Header />
      <Shall/>
      <About />
      <Section />
      <Contact /> 
      <Footer />
    </div>
  );
}

export default Home;

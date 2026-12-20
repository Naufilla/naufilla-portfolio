import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import "./App.css";
import About from "../src/sections/About";
import Skills from "../src/sections/Skills";
import Experience from "../src/sections/Experience";
import Projects from "../src/sections/Projects";
import Contact from "../src/sections/Contact";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <main className={`app ${theme}`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;

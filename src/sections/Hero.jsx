import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Code } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* LEFT CONTENT */}

      <div className="hero-content">
        <motion.div
          className="availability"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="status-dot"></span>
          SOFTWARE DEVELOPER
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Turning ideas into
          <br />
          <span>digital experiences.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Hi, I'm Naufilla Shaikh. A frontend developer passionate about
          building beautiful, responsive and meaningful digital experiences
          using modern web technologies.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <a href="#projects" className="primary-button">
            Explore my work
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            Get in touch
          </a>
        </motion.div>

        <motion.div
          className="hero-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <span>FIND ME ON</span>

          <a
            href="https://www.linkedin.com/in/naufilla-shaikh-7442b2287/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="social-linkedin"
          >
            in
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code size={19} />
          </a>
        </motion.div>
      </div>

      {/* RIGHT VISUAL */}

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="visual-circle circle-one"></div>
        <div className="visual-circle circle-two"></div>

        <div className="visual-center">
          <span>&lt; / &gt;</span>
          <p>BUILD · CREATE · INNOVATE</p>
        </div>

        <div className="floating-tag tag-one">React.js</div>

        <div className="floating-tag tag-two">JavaScript</div>

        <div className="floating-tag tag-three">CSS</div>
      </motion.div>

      {/* SCROLL INDICATOR */}

      <a href="#about" className="scroll-indicator">
        <ArrowDown size={16} />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}

export default Hero;

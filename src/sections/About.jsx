import { motion } from "framer-motion";
import { Code2, Layers3, MonitorSmartphone } from "lucide-react";

function About() {
  const highlights = [
    {
      icon: <Code2 size={22} />,
      title: "Frontend Development",
      description:
        "Building interactive and responsive interfaces using modern web technologies.",
    },
    {
      icon: <Layers3 size={22} />,
      title: "Reusable Components",
      description:
        "Creating organized, reusable UI components for maintainable applications.",
    },
    {
      icon: <MonitorSmartphone size={22} />,
      title: "Responsive Design",
      description:
        "Developing user-friendly experiences across desktop, tablet and mobile.",
    },
  ];

  return (
    <section className="about-section" id="about">
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label">GET TO KNOW ME</span>

        <h2>
          A little about <span>me.</span>
        </h2>

        <p>
          I'm Naufilla Shaikh, a frontend developer who enjoys turning ideas
          into clean, interactive and meaningful digital experiences.
        </p>

        <p>
          I work with technologies like React.js, JavaScript, Astro and Material
          UI to build responsive interfaces, integrate APIs and create reusable
          components.
        </p>

        <p>
          I believe in continuous learning, writing better code and improving
          every project through curiosity, creativity and problem-solving.
        </p>

        <a href="#contact" className="about-button">
          Let's connect <span>↗</span>
        </a>
      </motion.div>

      <div className="about-highlights">
        {highlights.map((item, index) => (
          <motion.div
            className="about-card"
            key={item.title}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div className="about-card-icon">{item.icon}</div>

            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default About;

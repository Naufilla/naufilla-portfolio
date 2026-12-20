import { motion } from "framer-motion";
import { BriefcaseBusiness, CalendarDays, ArrowUpRight } from "lucide-react";

function Experience() {
  const responsibilities = [
    "Develop and maintain responsive interfaces using React.js, JavaScript and Material UI.",
    "Build reusable components, forms, modals and interactive UI elements.",
    "Integrate REST APIs and manage application state using Redux.",
    "Work on responsive layouts and UI improvements for web applications.",
    "Develop website pages using Astro, HTML, CSS and JavaScript.",
    "Debug issues and improve the usability and maintainability of existing code.",
  ];

  return (
    <section className="experience-section" id="experience">
      <motion.div
        className="experience-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label">MY JOURNEY</span>
        <h2>
          Experience & <span>Growth.</span>
        </h2>
        <p>
          Every project is an opportunity to learn, solve problems and become a
          better developer.
        </p>
      </motion.div>

      <div className="experience-timeline">
        <motion.div
          className="experience-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="experience-marker">
            <BriefcaseBusiness size={22} />
          </div>

          <div className="experience-details">
            <div className="experience-top">
              <div>
                <span className="experience-type">PROFESSIONAL EXPERIENCE</span>
                <h3>Frontend Developer</h3>
                <h4>FriendsCampus</h4>
              </div>

              <span className="experience-date">
                <CalendarDays size={15} />
                Web Development
              </span>
            </div>

            <p className="experience-intro">
              Working on web application development and website improvements,
              focusing on responsive UI, reusable components and API
              integrations.
            </p>

            <ul className="experience-list">
              {responsibilities.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>

            <div className="experience-tech">
              {[
                "React.js",
                "JavaScript",
                "Material UI",
                "Redux",
                "Astro",
                "CSS",
              ].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;

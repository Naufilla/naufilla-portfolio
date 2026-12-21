import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Weather Detector",
      category: "Weather Application",
      description:
        "A weather application that allows users to search for weather information by entering a city name.",
      technologies: ["Frontend", "API Integration", "JavaScript"],
      link: "https://naufilla.github.io/Weather-Detector/",
    },
    {
      number: "02",
      title: "To-Do List",
      category: "Productivity Application",
      description:
        "A simple task management application designed to help users organize their daily activities.",
      technologies: ["Frontend", "JavaScript", "Interactive UI"],
      link: "https://naufilla.github.io/To-Do-List/",
    },
    {
      number: "03",
      title: "Counter App",
      category: "Interactive Application",
      description:
        "An interactive counter application featuring increment, decrement and reset functionality.",
      technologies: ["Frontend", "JavaScript", "UI Logic"],
      link: "https://naufilla.github.io/Counter/",
    },
    {
      number: "04",
      title: "Instacart UI Clone",
      category: "Website Recreation",
      description:
        "A grocery shopping website recreation inspired by the Instacart website interface.",
      technologies: ["Frontend", "UI Design", "Web Development"],
      link: "https://naufilla.github.io/Instacart/",
    },
    {
      number: "05",
      title: "FriendsCampus Foundation",
      category: "Non-Profit Website",
      description:
        "Developed a foundation website focused on education, digital learning, community support, and donation initiatives.",
      technologies: ["Astro", "JavaScript", "Tailwind CSS"],
      link: "https://www.friendscampus.com/foundation",
    },
    {
      number: "06",
      title: "SkinPurely",
      category: "Full-Stack E-Commerce Application",
      description:
        "A skincare e-commerce platform featuring a dynamic product catalog, product browsing and a responsive shopping experience. Built with React, Node.js, Express and MongoDB.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB"],
      link: "https://skinpurely-frontend.vercel.app/",
      github: "https://github.com/Naufilla/SkinPurely-frontend",
      backend: "https://github.com/Naufilla/SkinPurely-backend",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <motion.div
        className="projects-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label">MY RECENT WORK</span>

        <h2>
          Featured <span>Projects.</span>
        </h2>

        <p>
          A collection of projects where I experiment, learn new concepts and
          turn ideas into working applications.
        </p>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
          >
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <Code2 size={23} />
            </div>

            <span className="project-category">{project.category}</span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Live Project
                <ArrowUpRight size={18} />
              </a>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <Code2 size={18} />
                  Frontend
                </a>
              )}

              {project.backend && (
                <a
                  href={project.backend}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <Code2 size={18} />
                  Backend
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;

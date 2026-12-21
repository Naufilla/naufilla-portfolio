import { motion } from "framer-motion";
import { Code2, Palette, Wrench, Rocket } from "lucide-react";

function Skills() {
  const categories = [
    {
      title: "Frontend Development",
      subtitle: "Building the web",
      icon: <Code2 size={22} />,
      featured: true,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Astro"],
    },
    {
      title: "UI & Styling",
      subtitle: "Creating beautiful interfaces",
      icon: <Palette size={22} />,
      skills: [
        "Material UI",
        "Tailwind CSS",
        "Responsive Design",
        "Flexbox & Grid",
      ],
    },
    {
      title: "Tools & Workflow",
      subtitle: "My development toolkit",
      icon: <Wrench size={22} />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "npm"],
    },
    {
      title: "Currently Exploring",
      subtitle: "Always learning something new",
      icon: <Rocket size={22} />,
      skills: ["React Native", "Performance Optimization", "Next.js"],
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <motion.div
        className="skills-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label">MY TOOLKIT</span>
        <h2>
          Skills & <span>Technologies.</span>
        </h2>
        <p>
          The technologies and tools I use to bring ideas to life and build
          meaningful digital experiences.
        </p>
      </motion.div>

      <div className="skills-grid">
        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            className={`skill-card ${category.featured ? "featured" : ""}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
          >
            <div className="skill-card-heading">
              <div className="skill-icon">{category.icon}</div>
              <div>
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
              </div>
            </div>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "naufillashaikh@gmail.com",
    link: "mailto:naufillashaikh@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 97699 34493",
    link: "tel:+919769934493",
  },
  {
    icon: faLinkedin,
    label: "LinkedIn",
    value: "Connect with me",
    link: "https://www.linkedin.com/in/naufilla-shaikh-7442b2287/",
  },
  {
    icon: faGithub,
    label: "GitHub",
    value: "View my repositories",
    link: "https://github.com/Naufilla",
  },
];

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <motion.div
        className="contact-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">GET IN TOUCH</span>

        <h2>Let's work together.</h2>

        <p>
          Have an opportunity, a project idea, or just want to connect? I'd love
          to hear from you.
        </p>
      </motion.div>

      <div className="contact-grid">
        {contactDetails.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.a
              key={item.label}
              href={item.link}
              target={
                item.label === "Email" || item.label === "Phone"
                  ? undefined
                  : "_blank"
              }
              rel="noopener noreferrer"
              className="contact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
            >
              <div className="contact-icon">
                {item.icon === Mail || item.icon === Phone ? (
                  <item.icon size={21} />
                ) : (
                  <FontAwesomeIcon icon={item.icon} size="lg" />
                )}
              </div>

              <div className="contact-info">
                <span>{item.label}</span>
                <h3>{item.value}</h3>
              </div>

              <ArrowUpRight className="contact-arrow" size={20} />
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

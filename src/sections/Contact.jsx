import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

const Contact = () => {
  return (
    <section id="Contact" className="py-32 bg-primary relative overflow-hidden">
      {/* Subtle Background Glow for Depth */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-8 text-center relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-accent/30"></span>
            <span className="text-[10px] uppercase tracking-[0.5em] text-accent font-bold">
              03. What's Next?
            </span>
            <span className="h-[1px] w-8 bg-accent/30"></span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-secondary mb-8 tracking-tighter">
            Get In Touch
          </h2>
        </motion.div>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-muted text-[16px] md:text-lg leading-relaxed mb-12 max-w-md mx-auto font-light"
        >
          I’m currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <a
            href="mailto:abdulrahuman6281@gmail.com"
            className="inline-block px-12 py-5 border border-accent/40 text-accent text-xs uppercase tracking-[0.2em] font-bold rounded-full hover:bg-accent/5 hover:border-accent hover:shadow-[0_0_30px_rgba(var(--accent-rgb),0.1)] transition-all duration-500"
          >
            Say Hello
          </a>
        </motion.div>

        {/* Social Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center items-center space-x-12"
        >
          {[
            { icon: <FiGithub size={22} />, link: "https://github.com/AbdulRahuman01/" },
            { icon: <FiLinkedin size={22} />, link: "https://www.linkedin.com/in/abdulrahuman6281/" },
            { icon: <FiMail size={22} />, link: "mailto:abdulrahuman6281@gmail.com" }
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, color: "var(--accent)" }}
              className="text-muted/60 transition-all duration-300"
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Credit */}
        <p className="mt-20 text-[10px] uppercase tracking-[0.3em] text-muted/30">
          Designed & Built by Abdul Rahuman
        </p>
      </div>
    </section>
  );
};

export default Contact;
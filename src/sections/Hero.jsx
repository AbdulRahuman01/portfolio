import { motion } from "framer-motion";
import { 
  SiReact, SiDjango, SiTailwindcss, SiJavascript, 
  SiPython, SiPostgresql, SiVercel, SiGit 
} from "react-icons/si";

const Hero = () => {
  const iconVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 0.4,
      y: 0,
      transition: { delay: 0.8 + i * 0.1, duration: 0.5 }
    })
  };

  const techStack = [
    { icon: <SiReact size={28} />, name: "React" },
    { icon: <SiDjango size={28} />, name: "Django" },
    { icon: <SiTailwindcss size={28} />, name: "Tailwind" },
    { icon: <SiJavascript size={24} />, name: "JS" },
    { icon: <SiPython size={28} />, name: "Python" },
    { icon: <SiPostgresql size={28} />, name: "PostgreSQL" },
    { icon: <SiGit size={28} />, name: "Git" },
    { icon: <SiVercel size={24} />, name: "Vercel" },
  ];

  return (
    <section id="Home" className="min-h-screen flex flex-col justify-center bg-[#050505] overflow-hidden relative">
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-8 text-center relative z-10">
        
        <motion.p
          initial={{ opacity: 0, tracking: "0.1em" }}
          animate={{ opacity: 1, tracking: "0.5em" }}
          transition={{ duration: 1 }}
          className="text-[10px] md:text-xs uppercase text-accent font-bold mb-6"
        >
          Welcome to the Hub of
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter text-white"
        >
          Abdul <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-accent/50">Rahuman</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-2xl mx-auto text-muted text-sm md:text-base tracking-[0.15em] leading-relaxed mb-16 font-light uppercase"
        >
          Full Stack Architect building high-performance <br className="hidden md:block" /> 
          digital solutions with <span className="text-secondary font-semibold">React & Django</span>
        </motion.p>

        {/* Tech Icon Row */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-10 mb-20">
          {techStack.map((tech, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={iconVariants}
              whileHover={{ opacity: 1, scale: 1.1, color: "#6366F1" }}
              className="text-white cursor-help transition-all duration-300"
              title={tech.name}
            >
              {tech.icon}
            </motion.div>
          ))}
        </div>

        {/* Action Buttons with Mixed Gradient */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          {/* Primary Gradient Button */}
          <a
            href="#Contact"
            className="group relative px-10 py-4 rounded-full overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-accent via-[#818cf8] to-accent transition-all duration-500 group-hover:scale-105" />
            <span className="relative text-primary font-bold text-sm uppercase tracking-widest">
              Contact Me
            </span>
          </a>

          {/* Outline Gradient Button */}
          <a
            href="#projects"
            className="group relative px-10 py-4 rounded-full bg-transparent border border-white/10 overflow-hidden transition-all duration-500 hover:border-accent/50"
          >
            <span className="relative text-secondary group-hover:text-white font-bold text-sm uppercase tracking-widest transition-colors">
              View Work
            </span>
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
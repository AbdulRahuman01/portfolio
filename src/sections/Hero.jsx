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
    { icon: <SiReact size={26} />, name: "React" },
    { icon: <SiDjango size={26} />, name: "Django" },
    { icon: <SiTailwindcss size={26} />, name: "Tailwind" },
    { icon: <SiJavascript size={22} />, name: "JS" },
    { icon: <SiPython size={26} />, name: "Python" },
    { icon: <SiPostgresql size={26} />, name: "PostgreSQL" },
    { icon: <SiGit size={26} />, name: "Git" },
    { icon: <SiVercel size={22} />, name: "Vercel" },
  ];

  return (
    <section
      id="Home"
      className="min-h-screen flex flex-col justify-center
                 bg-[#050505] overflow-hidden relative"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 
                      -translate-x-1/2 -translate-y-1/2
                      w-[420px] h-[420px] md:w-[600px] md:h-[600px]
                      bg-accent/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto 
                      px-5 sm:px-8 lg:px-12
                      text-center relative z-10">

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-[10px] md:text-xs uppercase
                     text-accent font-bold mb-5 mt-5 tracking-[0.35em]"
        >
          Welcome to the Hub of
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl
                     font-black mb-6 tracking-tight text-white"
        >
          Abdul{" "}
          <span className="text-transparent bg-clip-text
                           bg-gradient-to-r from-white to-accent/60">
            Rahuman
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-xl mx-auto
                     text-muted text-xs sm:text-sm md:text-base
                     tracking-[0.15em] leading-relaxed
                     mb-12 font-light uppercase"
        >
          Full Stack Architect building high-performance
          digital solutions with{" "}
          <span className="text-secondary font-semibold">
            React & Django
          </span>
        </motion.p>

        {/* Tech Icons */}
        <div className="flex flex-wrap justify-center items-center
                        gap-6 sm:gap-8
                        mb-12 md:mb-16">
          {techStack.map((tech, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={iconVariants}
              whileHover={{ opacity: 1, scale: 1.1, color: "#6366F1" }}
              className="text-white transition-all duration-300"
              title={tech.name}
            >
              {tech.icon}
            </motion.div>
          ))}
        </div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row justify-center gap-5"
        >
          <a
            href="#Contact"
            className="relative px-10 py-4 rounded-full overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r
                             from-accent via-[#818cf8] to-accent
                             transition-transform duration-500
                             group-hover:scale-105" />
            <span className="relative text-primary font-bold
                             text-xs uppercase tracking-widest">
              Contact Me
            </span>
          </a>

          <a
            href="#projects"
            className="relative px-10 py-4 rounded-full
                       border border-white/15
                       hover:border-accent/50
                       transition-all duration-500"
          >
            <span className="text-secondary font-bold
                             text-xs uppercase tracking-widest">
              View Work
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

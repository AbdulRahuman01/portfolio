import { motion } from "framer-motion";

const About = () => {
  const skills = ["React", "Tailwind", "JavaScript", "Python", "Django", "REST API", "PostgreSQL", "Git","Redux","HTML5","CSS3","MySQL"];

  // Animation variants for the skills container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // This creates the "waterfall" effect
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section id="About" className="py-32 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 lg:gap-32 items-center">
        
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[1px] w-12 bg-accent/50"></span>
            <h2 className="text-xs uppercase tracking-[0.4em] text-accent font-bold">
              01. Background
            </h2>
          </div>

          <h3 className="text-5xl font-bold text-secondary mb-8 tracking-tighter leading-tight">
            Crafting digital <br /> 
            <span className="text-muted/50 text-4xl">experiences.</span>
          </h3>

          <div className="space-y-6 text-muted text-[17px] leading-relaxed max-w-lg">
            <p className="font-medium text-secondary/90">
              I’m a full stack developer who believes that code should be as 
              <span className="text-accent"> elegant </span> as the interface it powers.
            </p>
            <p className="font-light">
              I specialize in bridging the gap between complex backend logic and 
              minimalist frontend design. My goal is always the same: to build 
              products that feel intuitive and perform flawlessly.
            </p>
          </div>
        </motion.div>

        {/* Right Side: Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill}
              variants={itemVariants}
              whileHover={{ scale: 1.05, borderColor: "rgba(var(--accent), 0.5)" }}
              className="bg-[#0A0A0A] border border-white/[0.03] rounded-xl py-4 px-2 text-center text-[10px] uppercase tracking-[0.2em] text-muted hover:text-secondary hover:border-white/20 transition-colors duration-300 cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
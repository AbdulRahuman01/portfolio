import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const ProjectCard = ({ image, title, description, tech, url }) => {
  const techStack = tech.split(",").map(item => item.trim());

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative rounded-2xl overflow-hidden
                 bg-[#0A0A0A]
                 border border-white/10
                 hover:border-accent/40
                 transition-all duration-500
                 flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative h-56 w-full overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover
                       opacity-75
                       group-hover:opacity-100
                       group-hover:scale-105
                       transition-all duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center
                          bg-gradient-to-br from-accent/20 to-black
                          text-white/70 text-lg font-semibold tracking-tight">
            {title}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-grow">
        {/* Title + Link */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold tracking-tight text-secondary">
            {title}
          </h3>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent transition-colors duration-300"
          >
            <FiArrowUpRight size={22} />
          </a>
        </div>

        {/* Description */}
        <p className="text-muted text-[14px] leading-relaxed mb-5 font-light">
          {description}
        </p>

        {/* Skills / Tech Stack (KEPT & EMPHASIZED) */}
        <div className="mt-auto flex flex-wrap gap-2">
          {techStack.map((item, index) => (
            <span
              key={index}
              className="text-[10px] uppercase tracking-[0.15em]
                         text-muted
                         border border-white/15
                         px-3 py-1 rounded-full
                         group-hover:border-accent/40
                         transition-colors duration-500"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;

import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";

// Temporary placeholder images
import project1 from "../assets/images/project1.jpg";
import project2 from "../assets/images/project2.jpg";
import project3 from "../assets/images/project3.jpg";
import fixanycars from "../assets/images/Pasted image.png";
import ummulquratvm from "../assets/images/Pasted image (2).png";

const Projects = () => {
  return (
    <section 
      id="projects" 
      className="py-32" 
      style={{ backgroundColor: '#050505' }} // Forcing the dark design
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading - Minimalist numbering and bold title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          {/* Subtle Indigo Label */}
          <span className="text-[10px] uppercase tracking-[0.5em] text-[#6366F1] font-bold mb-4 block">
            02. Selected Work
          </span>
          {/* Clean White Heading */}
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
            Case Studies
          </h2>
        </motion.div>

        {/* Client Work */}
        <div className="mb-24">
          <h3 className="text-xs uppercase tracking-[0.3em] text-muted font-bold mb-8">
            Client Work
          </h3>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard
            image={fixanycars}
            title="FixAnyCars"
            description="My first professional project: a live website built and delivered for a real client business."
            tech="Next.js, Live in Production"
            url="https://www.fixanycars.com"
          />

          <ProjectCard
            image={ummulquratvm}
            title="Ummul Qura TVM"
            description="A live website built and delivered for a real client."
            tech="Live in Production"
            url="https://www.ummulquratvm.com"
          />
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-muted font-bold mb-8">
            Other Projects
          </h3>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard
            image={project1}
            title="DataWise AI"
            description="Designed and implemented an AI-powered full-stack system that converts natural language inputs into optimized SQL queries and executes them on a MySQL database"
            tech="React, Tailwind, Django,DRF, MySQL, GroqAI API"
            url="https://datawise-ai.vercel.app/"
          />

          <ProjectCard
            image={project2}
            title="OttFlix"
            description="OTTFlix is a full-stack OTT platform that allows users to browse movies, manage subscriptions, and authenticate securely. Built with a React frontend and Django REST backend, it features token-based authentication, dynamic content rendering, and a scalable API architecture."
            tech="React, Django, DRF"
            url="https://ottmovieflix.vercel.app/"
          />

          <ProjectCard
            image={project3}
            title="E-Commerce"
            description="A modern e-commerce frontend built using React, showcasing product browsing, cart functionality, and a clean, responsive shopping experience.An interactive platform designed to solve real-world problems efficiently."
            tech="React, PostgreSQL, Git"
            url="https://e-commerce-web-application-blush.vercel.app/"
          />
          </div>
        </div>

        {/* Muted GitHub Link */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-24 text-center"
        >
          <a 
            href="https://github.com/AbdulRahuman01/" 
            target="_blank" 
            className="text-[#9CA3AF] hover:text-[#6366F1] text-xs uppercase tracking-[0.3em] transition-colors border-b border-white/10 pb-2"
          >
            View archive on GitHub
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;

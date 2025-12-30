import { motion } from "framer-motion";

const Navbar = () => {
  // Ensure these strings match the 'id' attributes in your Section components exactly
  const navLinks = [
    { name: "Home", id: "Home" }, 
    { name: "Projects", id: "Projects" },
    { name: "About", id: "About" },
    { name: "Contact", id: "Contact" }
  ];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full bg-primary/80 backdrop-blur-xl z-50 border-b border-white/[0.03]"
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
        
        <motion.h1 
          whileHover={{ scale: 1.02 }}
          className="text-lg font-bold text-secondary tracking-tighter cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Abdul<span className="text-accent">.</span>Rahuman
        </motion.h1>

        <ul className="hidden md:flex space-x-10 text-[11px] uppercase tracking-[0.2em] text-muted font-semibold">
          {navLinks.map((link) => (
            <motion.li 
              key={link.name}
              whileHover={{ y: -2 }}
              className="relative group transition-colors duration-300 hover:text-secondary cursor-pointer"
            >
              {/* This href must match the id on your sections */}
              <a href={`#${link.id}`}>{link.name}</a>
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
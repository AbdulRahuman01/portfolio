import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {
  return (
    // Added selection:bg-accent/30 to make text highlighting match your theme
    <div className="bg-slate-900 text-white min-h-screen">
      {/* The Navbar stays fixed at the top */}
      <Navbar />
      
      {/* Removed the pt-24 from main since we used min-h-screen in the Hero.
          The Hero section handles its own centering, making for a cleaner landing.
      */}
      <main>
        <Hero />
        
        {/* Each section now flows naturally with the primary background */}
        <About />
        <Projects />
        <Contact />
      </main>

      {/* Simple Footer 
          In the "Sophisticated Tech" style, footers are extremely minimal.
      */}
      <footer className="py-10 border-t border-white/5 text-center">
        <p className="text-muted text-[10px] uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} Abdul Rahuman • Built with React & Tailwind
        </p>
      </footer>
    </div>
  );
}

export default App;
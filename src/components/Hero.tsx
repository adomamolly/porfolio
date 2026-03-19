import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FileText } from 'lucide-react';

const roles = [
  "Mathematician.",
  "Developer.",
  "Soccer Player.",
  "Multi-instrumentalist."
];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 text-gradient">
          ADWOA ADOMA AMOO
        </h1>
        <div className="h-12 md:h-20 flex items-center justify-center">
          <p className="text-xl md:text-3xl font-mono text-blue-400/80 tracking-widest">
            {displayText}
            <span className="animate-pulse ml-1">_</span>
          </p>
        </div>
        <p className="mt-6 text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
          Bridging technical rigor in mathematics with creative software engineering. 
          Currently studying <span className="text-zinc-200">Applied Mathematics</span> and <span className="text-zinc-200">Computer Science</span> at Wake Forest University.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a 
            href="/resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative px-10 py-4 rounded-full bg-blue-600 text-white font-semibold overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <FileText className="w-5 h-5 relative" />
            <span className="relative">View Resume</span>
          </a>
          <div className="flex gap-6">
            <a 
              href="https://github.com/adomamolly" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/10 glass hover:bg-white/5 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/adwoaadomaamoo/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/10 glass hover:bg-white/5 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </motion.div>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-zinc-500 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs uppercase tracking-widest font-mono">Click anywhere to drop particles</span>
        <div className="w-px h-12 bg-zinc-800" />
      </div>
    </section>
  );
};

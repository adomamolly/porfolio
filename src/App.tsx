import { MonteCarloBackground } from './components/MonteCarloBackground';
import { Hero } from './components/Hero';
import { ProjectGallery } from './components/ProjectGallery';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { FunSection } from './components/FunSection';
import { SkillsBento } from './components/SkillsBento';
import { SoccerBall } from './components/SoccerBall';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen overflow-x-hidden mesh-gradient">
      {/* Mesh Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-blue-500/5 rounded-full blur-[100px] animate-blob animation-delay-4000" />
      </div>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-blue-400 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Interactive Background */}
      <MonteCarloBackground />
      <SoccerBall />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        
        <div className="space-y-8 pb-20">
          <ProjectGallery />
          <ExperienceTimeline />
          <SkillsBento />
          <FunSection />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 px-4 bg-zinc-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-zinc-500 font-mono text-[10px] tracking-[0.2em] uppercase">
            © 2026 ADWOA ADOMA AMOO. BUILT WITH REACT & MATH.
          </div>
          <div className="flex gap-12">
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-blue-400 transition-all duration-300 font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              Resume
            </a>
            <a 
              href="https://github.com/adomamolly" 
              className="text-zinc-500 hover:text-blue-400 transition-all duration-300 font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              Github
            </a>
            <a 
              href="https://www.linkedin.com/in/adwoaadomaamoo/" 
              className="text-zinc-500 hover:text-blue-400 transition-all duration-300 font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

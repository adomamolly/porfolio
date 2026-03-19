import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';

export const SoccerBall = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 }); // Start off-screen
  const controls = useAnimation();

  useEffect(() => {
    // Center the ball on mount
    const centerX = window.innerWidth / 2 - 24;
    const centerY = window.innerHeight / 2 - 24;
    setPosition({ x: centerX, y: centerY });
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Optional: make it follow or run away
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const kick = async () => {
    const randomX = (Math.random() - 0.5) * 400;
    const randomY = (Math.random() - 0.5) * 400;
    
    await controls.start({
      x: position.x + randomX,
      y: position.y + randomY,
      rotate: 720,
      transition: { type: 'spring', stiffness: 100, damping: 10 }
    });
    
    setPosition(prev => ({ x: prev.x + randomX, y: prev.y + randomY }));
  };

  return (
    <motion.div
      animate={controls}
      drag
      dragConstraints={{ left: 0, right: window.innerWidth - 50, top: 0, bottom: window.innerHeight - 50 }}
      onTap={kick}
      className="fixed z-[100] cursor-pointer select-none"
      style={{ left: position.x, top: position.y }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="w-12 h-12 bg-white rounded-full border-2 border-zinc-900 flex items-center justify-center shadow-xl overflow-hidden">
        <div className="grid grid-cols-2 gap-1 w-full h-full p-1">
          <div className="bg-zinc-900 rounded-sm" />
          <div className="bg-white" />
          <div className="bg-white" />
          <div className="bg-zinc-900 rounded-sm" />
        </div>
      </div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 blur-sm rounded-full" />
    </motion.div>
  );
};

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Trophy, Zap, Target, Users, Piano, Guitar, Drum, Mic2, Goal } from 'lucide-react';

export const FunSection = () => {
  const [showGoal, setShowGoal] = useState(false);

  const handleShoot = () => {
    setShowGoal(true);
    setTimeout(() => setShowGoal(false), 2000);
  };

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-2">Off the Field & Off the Charts</h2>
        <p className="text-zinc-400">Where personality meets performance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Soccer Player Card */}
        <div className="space-y-6">
          <h3 className="text-xl font-mono text-blue-400 flex items-center gap-2">
            <Trophy className="w-5 h-5" /> THE SOCCER PITCH
          </h3>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative w-full max-w-sm mx-auto aspect-[3/4] bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-[2rem] p-1 border border-zinc-700 overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            <div className="relative h-full w-full bg-zinc-900/90 rounded-[1.8rem] p-8 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-blue-500/10 border-2 border-blue-500/30 flex items-center justify-center mb-6">
                <Users className="w-16 h-16 text-blue-400" />
              </div>
              
              <div className="text-center mb-8">
                <h4 className="text-2xl font-bold tracking-tighter">ADWOA AMOO</h4>
                <p className="text-blue-400 font-mono text-sm">DEFENSIVE MIDFIELDER / OUTBACK</p>
              </div>

              <div className="grid grid-cols-2 gap-x-12 gap-y-6 w-full">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold">92</span>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Teamwork</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold">88</span>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Stamina</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold">95</span>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Strategy</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-bold">90</span>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Vision</span>
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-zinc-800 w-full text-center relative">
                <AnimatePresence>
                  {showGoal && (
                    <motion.div
                      initial={{ scale: 0, y: 0, opacity: 0 }}
                      animate={{ scale: 2, y: -100, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
                    >
                      <div className="bg-blue-500 text-white px-6 py-2 rounded-full font-bold text-2xl shadow-2xl flex items-center gap-2">
                        <Goal className="w-8 h-8" /> GOAL!
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <button 
                  onClick={handleShoot}
                  className="mb-4 px-6 py-2 rounded-full bg-blue-500 text-white font-bold text-xs hover:scale-110 transition-transform active:scale-95"
                >
                  SHOOT!
                </button>
                <p className="text-[10px] text-zinc-500 italic">"Why Soccer is just Applied Math"</p>
                <p className="text-[11px] text-zinc-400 mt-1">Calculating pass vectors & goal probabilities in real-time.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Music Room */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-xl font-mono text-blue-400 flex items-center gap-2">
              <Music className="w-5 h-5" /> THE MUSIC ROOM
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-6 rounded-2xl flex flex-col items-center gap-4">
                <Piano className="w-8 h-8 text-zinc-400" />
                <span className="font-mono text-sm">Piano</span>
              </div>
              <div className="glass p-6 rounded-2xl flex flex-col items-center gap-4">
                <Guitar className="w-8 h-8 text-zinc-400" />
                <span className="font-mono text-sm">Guitar</span>
              </div>
              <div className="glass p-6 rounded-2xl flex flex-col items-center gap-4 col-span-2">
                <Drum className="w-8 h-8 text-zinc-400" />
                <span className="font-mono text-sm">Drum Set</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center w-full">
            <div className="glass rounded-2xl overflow-hidden w-full max-w-[660px]">
              <iframe 
                allow="autoplay *; encrypted-media *;" 
                frameBorder="0" 
                height="450" 
                style={{ width: '100%', overflow: 'hidden', background: 'transparent' }} 
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation" 
                src="https://embed.music.apple.com/us/playlist/kehl/pl.u-LdbqebdC2y9WK39"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

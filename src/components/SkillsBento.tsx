import { motion } from 'motion/react';
import { Code2, Cpu, Brain, Database, Globe, Terminal } from 'lucide-react';

export const SkillsBento = () => {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-2">Technical Skills</h2>
        <p className="text-zinc-400">A bento box of my technological toolkit.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[180px]">
        {/* Languages */}
        <motion.div 
          whileHover={{ scale: 0.98 }}
          className="md:col-span-2 glass rounded-3xl p-8 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <Code2 className="w-8 h-8 text-blue-400" />
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Languages</span>
          </div>
          <div className="flex flex-wrap gap-4">
            {["Python", "Java", "JavaScript", "TypeScript", "C++"].map(lang => (
              <span key={lang} className="text-2xl font-bold">{lang}</span>
            ))}
          </div>
        </motion.div>

        {/* Math Brain */}
        <motion.div 
          whileHover={{ scale: 0.98 }}
          className="glass rounded-3xl p-8 flex flex-col justify-between bg-blue-500/5 border-blue-500/20"
        >
          <Brain className="w-8 h-8 text-blue-400" />
          <div>
            <h4 className="font-bold mb-1">Math Brain</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">Stochastic Modeling, Numerical Methods, Risk Modeling.</p>
          </div>
        </motion.div>

        {/* Frontend */}
        <motion.div 
          whileHover={{ scale: 0.98 }}
          className="glass rounded-3xl p-8 flex flex-col justify-between"
        >
          <Globe className="w-8 h-8 text-blue-400" />
          <div>
            <h4 className="font-bold mb-1">Frontend</h4>
            <p className="text-xs text-zinc-400">React, Next.js, Tailwind CSS, HTML5/CSS3.</p>
          </div>
        </motion.div>

        {/* Backend */}
        <motion.div 
          whileHover={{ scale: 0.98 }}
          className="glass rounded-3xl p-8 flex flex-col justify-between"
        >
          <Database className="w-8 h-8 text-blue-400" />
          <div>
            <h4 className="font-bold mb-1">Backend</h4>
            <p className="text-xs text-zinc-400">Node.js, Express, MongoDB, PostgreSQL.</p>
          </div>
        </motion.div>

        {/* Tools */}
        <motion.div 
          whileHover={{ scale: 0.98 }}
          className="glass rounded-3xl p-8 flex flex-col justify-between"
        >
          <Terminal className="w-8 h-8 text-blue-400" />
          <div>
            <h4 className="font-bold mb-1">Tools</h4>
            <p className="text-xs text-zinc-400">Git, Docker, AWS, Tableau, Power BI.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

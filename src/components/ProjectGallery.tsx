import { motion } from 'motion/react';
import { LineChart, Line, ResponsiveContainer, YAxis, XAxis, Tooltip } from 'recharts';
import { Github, ExternalLink, TrendingUp, Layout, BarChart3 } from 'lucide-react';

const stockData = [
  { day: 1, price: 100, sma: 95 },
  { day: 2, price: 105, sma: 98 },
  { day: 3, price: 102, sma: 100 },
  { day: 4, price: 110, sma: 102 },
  { day: 5, price: 115, sma: 105 },
  { day: 6, price: 112, sma: 108 },
  { day: 7, price: 120, sma: 112 },
];

const cardClass = "glass glass-hover rounded-[2rem] overflow-hidden flex flex-col h-full min-h-[520px] group";
const cardBodyClass = "p-8 flex-1 flex flex-col";

export const ProjectGallery = () => {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Math & Code Gallery</h2>
        <p className="text-zinc-400 max-w-xl mx-auto">Solving complex problems through algorithmic thinking and elegant code.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {/* Stock Price Tracker */}
        <motion.div
          whileHover={{ y: -10 }}
          className={cardClass}
        >
          <div className="h-56 bg-zinc-900/50 p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stockData}>
                <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="sma" stroke="#60a5fa" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className={cardBodyClass}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">Stock Tracker</h3>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              A dashboard visualizing moving average crossover strategies. Built with Python and Streamlit to backtest trading signals.
            </p>
            <div className="mt-auto flex gap-6">
              <a
                href="https://github.com/adomamolly/stockpricetracker"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 hover:text-blue-400 transition-colors tracking-widest uppercase"
              >
                <Github className="w-4 h-4" /> REPO
              </a>
              <button className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 hover:text-blue-400 transition-colors tracking-widest uppercase">
                <ExternalLink className="w-4 h-4" /> DEMO
              </button>
            </div>
          </div>
        </motion.div>

        {/* Monte Carlo Simulator (Shock Prop) */}
        <motion.div
          whileHover={{ y: -10 }}
          className={cardClass}
        >
          <div className="h-56 bg-zinc-900/50 flex items-center justify-center p-8 relative">
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative w-36 h-36 border border-white/10 rounded-full flex items-center justify-center">
              <div className="absolute inset-0 border-2 border-blue-500/10 rounded-full animate-ping" />
              <BarChart3 className="w-14 h-14 text-blue-400" />
            </div>
          </div>
          <div className={cardBodyClass}>
            <div className="flex flex-col items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">Shock Prop</h3>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              Monte Carlo simulation modeling random shocks in interconnected systems. Analyzes variance and tail-risk behavior.
            </p>
            <div className="mt-auto flex gap-6 justify-center">
              <a
                href="https://github.com/adomamolly/mcshocksim"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 hover:text-blue-400 transition-colors tracking-widest uppercase"
              >
                <Github className="w-4 h-4" /> REPO
              </a>
              <button className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 hover:text-blue-400 transition-colors tracking-widest uppercase">
                <ExternalLink className="w-4 h-4" /> DEMO
              </button>
            </div>
          </div>
        </motion.div>

        {/* TaskFlow */}
        <motion.div
          whileHover={{ y: -10 }}
          className={cardClass}
        >
          <div className="h-56 bg-zinc-900/50 flex items-center justify-center p-8 relative">
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="w-full space-y-3 relative z-10">
              <div className="h-10 bg-blue-500/10 rounded-xl border border-blue-500/20 flex items-center px-4 text-xs font-mono text-blue-300">
                [ ] Implement Auth
              </div>
              <div className="h-10 bg-zinc-800/50 rounded-xl border border-white/5 flex items-center px-4 text-xs font-mono text-zinc-500">
                [x] Setup Database
              </div>
              <div className="h-10 bg-blue-500/10 rounded-xl border border-blue-500/20 flex items-center px-4 text-xs font-mono text-blue-300">
                [ ] Drag & Drop UI
              </div>
            </div>
          </div>
          <div className={cardBodyClass}>
            <div className="flex flex-col items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Layout className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">TaskFlow</h3>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              Full-stack productivity app with React/Node.js. Features drag-and-drop reordering and real-time notifications.
            </p>
            <div className="mt-auto flex gap-6 justify-center">
              <a
                href="https://github.com/adomamolly/task-manager-fullstack"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 hover:text-blue-400 transition-colors tracking-widest uppercase"
              >
                <Github className="w-4 h-4" /> REPO
              </a>
              <button className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 hover:text-blue-400 transition-colors tracking-widest uppercase">
                <ExternalLink className="w-4 h-4" /> DEMO
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

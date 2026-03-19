import { motion } from 'motion/react';

const experiences = [
  {
    title: "Resident Advisor",
    company: "Wake Forest University",
    date: "Aug 2025 - Present",
    description: "Support and mentor a diverse community of students by fostering an inclusive and engaging living environment. Develop and implement programs that build connection, encourage personal growth, and promote student well-being, while ensuring compliance with university policies.",
    tags: ["Mentorship", "Program Development", "Student Well-being"]
  },
  {
    title: "Contributor",
    company: "Wake Forest Deacon Code",
    date: "Aug 2025",
    description: "Built data pipelines in Python for handling structured and unstructured datasets, improving reproducibility and efficiency.",
    tags: ["Python", "Data Pipelines", "Reproducibility"]
  },
  {
    title: "Software Engineer Intern",
    company: "PerFocus Innovation",
    date: "June 2025 - Aug 2025",
    description: "Designed and implemented responsive web interfaces using React, HTML5, and CSS3 in Tema, Ghana.",
    tags: ["React", "UI/UX", "Responsive Design"]
  },
  {
    title: "Data Science Intern",
    company: "WFU University Advancement",
    date: "Sept 2024 - May 2025",
    description: "Maintained donor databases, performed data validation, and troubleshot database-related issues.",
    tags: ["Data Validation", "Database Maintenance", "SQL"]
  }
];

export const ExperienceTimeline = () => {
  return (
    <section className="py-12 px-4 bg-zinc-900/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-2">Experience Timeline</h2>
          <p className="text-zinc-400">A log of my professional journey.</p>
        </div>

        <div className="glass rounded-xl overflow-hidden terminal-shadow">
          <div className="bg-zinc-800 px-4 py-2 flex items-center gap-2 border-b border-zinc-700">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-amber-500/50" />
              <div className="w-3 h-3 rounded-full bg-blue-500/50" />
            </div>
            <span className="text-[10px] font-mono text-zinc-500 ml-4 uppercase tracking-widest">experience.log</span>
          </div>
          
          <div className="p-6 font-mono text-sm space-y-8">
            {experiences.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-6 border-l border-zinc-800"
              >
                <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-blue-500" />
                <div className="mb-1 flex flex-wrap items-center gap-x-4">
                  <span className="text-blue-400">{exp.date}</span>
                  <span className="text-zinc-100 font-bold">{exp.title} @ {exp.company}</span>
                </div>
                <p className="text-zinc-400 mb-3 leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(tag => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-500 border border-zinc-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
            
            <div className="pt-4 text-blue-500 animate-pulse">
              $ _
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

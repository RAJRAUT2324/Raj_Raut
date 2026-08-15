import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skillsData = [
  // Development (♠)
  { name: 'C/C++', category: 'Development', rank: 'A', suit: '♠' },
  { name: 'MERN Stack', category: 'Development', rank: 'K', suit: '♠' },
  { name: 'React.js', category: 'Development', rank: 'K', suit: '♠' },
  { name: 'Java (incl. Advanced Java)', category: 'Development', rank: 'A', suit: '♠' },
  { name: 'Data Structures & Algorithms', category: 'Development', rank: 'A', suit: '♠', subtext: '1000+ problems solved across platforms' },
  { name: 'Python', category: 'Development', rank: 'K', suit: '♠' },
  { name: 'Spring Boot & Related', category: 'Development', rank: 'J', suit: '♠', subtext: 'Currently learning' },
  { name: 'System Design', category: 'Development', rank: 'J', suit: '♠', subtext: 'Currently learning' },

  // AI & GenAI (♥)
  { name: 'Generative AI (LangChain, RAG)', category: 'AI & GenAI', rank: 'Q', suit: '♥' },
  { name: 'AI Agent Creation', category: 'AI & GenAI', rank: 'Q', suit: '♥' },
  { name: 'Model Deployment (basic)', category: 'AI & GenAI', rank: 'Q', suit: '♥' },

  // Data & Databases (♦)
  { name: 'SQL', category: 'Data & Databases', rank: 'K', suit: '♦' },
  { name: 'MongoDB', category: 'Data & Databases', rank: 'K', suit: '♦' },
  { name: 'Python for Data Analysis', category: 'Data & Databases', rank: 'Q', suit: '♦' },

  // Tools & Deployment (♣)
  { name: 'Git & GitHub', category: 'Tools & Deployment', rank: 'K', suit: '♣' },
  { name: 'Netlify / Vercel / Render', category: 'Tools & Deployment', rank: 'K', suit: '♣' },
  { name: 'Docker', category: 'Tools & Deployment', rank: 'J', suit: '♣', subtext: 'Currently learning' },

  // Soft Skills (★)
  { name: 'Communication (English & Hindi)', category: 'Soft Skills', rank: 'A', suit: '★', subtext: 'Strong storytelling ability' },
  { name: 'Problem Solving', category: 'Soft Skills', rank: 'A', suit: '★' },
  { name: 'Team Collaboration', category: 'Soft Skills', rank: 'K', suit: '★' },
];

const categories = ['All', 'Development', 'AI & GenAI', 'Data & Databases', 'Tools & Deployment', 'Soft Skills'];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = skillsData.filter(skill => 
    activeCategory === 'All' ? true : skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-background border-t border-border-color">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-10 flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">Skill Deck</h2>
          <p className="text-text-muted mt-4 max-w-lg">
            A hand I've been building, one skill at a time.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-text-muted mt-6 max-w-2xl mx-auto font-medium">
            <span className="flex items-center gap-1"><strong className="text-accent font-display text-base">A</strong> = Advanced (90%+)</span>
            <span className="flex items-center gap-1"><strong className="text-accent font-display text-base">K</strong> = Strong (75-89%)</span>
            <span className="flex items-center gap-1"><strong className="text-accent font-display text-base">Q</strong> = Intermediate (50-74%)</span>
            <span className="flex items-center gap-1"><strong className="text-accent font-display text-base">J</strong> = Learning (&lt;50%)</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-sm border ${
                activeCategory === cat 
                  ? 'bg-[var(--text-main)] text-[var(--bg-main)] border-transparent' 
                  : 'bg-transparent text-[var(--text-main)] border-[var(--border-color)] hover:border-[var(--text-main)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Card Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="group relative flex flex-col justify-between bg-card-bg border border-border-color rounded-2xl p-4 hover:shadow-md hover:border-accent hover:-translate-y-1 transition-all duration-300 min-h-[14rem]"
              >
                {/* Top-left rank & Top-right suit */}
                <div className="flex justify-between items-start w-full">
                  <span className="text-xl md:text-2xl font-bold font-display text-accent leading-none">{skill.rank}</span>
                  <span className="text-xl md:text-2xl text-accent leading-none">{skill.suit}</span>
                </div>

                {/* Center text */}
                <div className="flex flex-col items-center justify-center text-center my-auto px-1 py-4">
                  <h3 className="font-bold text-text-main leading-tight text-sm md:text-base">{skill.name}</h3>
                  {skill.subtext && (
                    <p className="text-text-muted text-[10px] md:text-xs mt-2 leading-snug">{skill.subtext}</p>
                  )}
                </div>

                {/* Bottom-right mirrored rank */}
                <div className="flex justify-end items-end w-full">
                  <span className="text-xl md:text-2xl font-bold font-display text-accent rotate-180 leading-none">{skill.rank}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

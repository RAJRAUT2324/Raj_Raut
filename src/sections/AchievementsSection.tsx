import { motion } from 'framer-motion';

const achievementsData = [
  {
    title: "Best Student Award 2024",
    tag: "TOP HONOR",
    description: "Awarded Best Student for overall development at DY Patil College of Architecture, Akurdi."
  },
  {
    title: "National Hackathon Finalist",
    tag: "MILESTONE",
    description: "Finalist in 5+ national-level hackathons, building and presenting under time pressure."
  },
  {
    title: "Development Competition Wins",
    tag: "MILESTONE",
    description: "Won multiple development competitions across college and inter-college events."
  },
  {
    title: "Team Leadership",
    tag: "LEADERSHIP",
    description: "Consistently led collaborative teams across hackathons and competitions."
  },
  {
    title: "Competitive Programming",
    tag: "MILESTONE",
    description: "Solved 1000+ DSA problems across multiple competitive programming platforms."
  },
  {
    title: "Critical Thinking & Problem Solving",
    tag: "SKILL",
    description: "Strong analytical approach applied consistently across competitions and real projects."
  }
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 px-6 md:px-12 bg-background border-t border-border-color">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">Achievements</h2>
          <p className="text-text-muted mt-4 max-w-lg">
            Milestones from competitions, teams, and consistent problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievementsData.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group bg-card-bg border border-border-color rounded-2xl p-6 hover:shadow-md hover:border-accent hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex justify-end mb-4">
                <span className="text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full border border-accent text-accent uppercase">
                  {achievement.tag}
                </span>
              </div>
              
              <div>
                <h3 className="text-lg md:text-xl font-bold font-display text-text-main mb-2 leading-tight">
                  {achievement.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

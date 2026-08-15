import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const highlights = [
  "5+ National-Level Hackathon Finalist",
  "2026-27 Google Student Ambassador",
  "8+ Months Running Own Agency"
];

const timelineData = [
  {
    role: "Founder",
    company: "Aarambh Tech Solutions",
    duration: "[January 2025] – Present",
    bullets: [
      "Founded and lead a self-run software agency delivering AI automation, web development, and design solutions",
      "Manage end-to-end client projects from scoping to deployment",
      "Building a team-oriented service model across AI, web dev, and content"
    ]
  },
  {
    role: "Google Student Ambassador",
    company: "Google",
    duration: "2026 – 2027",
    bullets: [
      "Represent Google as a campus ambassador, driving awareness of Google developer tools and programs",
      "Organize and lead student-focused tech sessions and community initiatives"
    ]
  },
  {
    role: "AWS Student Builder / Campus Leader — Intern",
    company: "AWS",
    duration: "2026 – 2027",
    bullets: [
      "Led AWS community initiatives on campus as part of AWS Builder Center",
      "Organized workshops and sessions on AWS cloud fundamentals and student builder programs",
      "Grew active student engagement in cloud learning through hands-on community events"
    ]
  },
  {
    role: "Virtual Internship",
    company: "TCS iON (AICTE Eduskill)",
    duration: "",
    bullets: [
      "Completed a structured virtual internship under the AICTE Eduskill – TCS iON program",
      "Applied core technical skills in a guided industry-aligned project format"
    ]
  },
  {
    role: "Virtual Internship",
    company: "Wadhwani Foundation",
    duration: "",
    bullets: [
      "Completed a virtual internship program with Wadhwani Foundation",
      "Strengthened practical and professional skill development through structured modules"
    ]
  }
];

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastItemRef = useRef<HTMLDivElement>(null);
  const [stopPosition, setStopPosition] = useState(0);

  useEffect(() => {
    const updatePosition = () => {
      if (containerRef.current && lastItemRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const lastItemRect = lastItemRef.current.getBoundingClientRect();
        // The dot is exactly at top-10 (40px). 
        const offset = lastItemRect.top - containerRect.top + 40;
        setStopPosition(offset);
      }
    };
    
    updatePosition();
    // Use a small timeout to ensure layout is complete
    setTimeout(updatePosition, 100);
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0px", `${stopPosition ? stopPosition - 72 : 0}px`]);
  const dotPosition = useTransform(scrollYProgress, [0, 1], ["72px", `${stopPosition || 72}px`]);

  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-background border-t border-border-color overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-10 flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">Experience</h2>
          <p className="text-text-muted mt-4 max-w-lg">
            The path so far — building, leading, and learning in public.
          </p>
        </div>

        {/* Highlights Row */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-4xl mx-auto">
          {highlights.map((highlight, i) => (
            <span 
              key={i}
              className="px-5 py-2.5 rounded-full bg-[var(--text-main)] text-[var(--bg-main)] text-sm font-medium shadow-sm border border-transparent"
            >
              {highlight}
            </span>
          ))}
        </div>

        {/* Timeline */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto pb-12">
          {/* Background Vertical Line */}
          <div 
            className="absolute left-[1.375rem] md:left-1/2 w-[2px] bg-border-color -translate-x-1/2" 
            style={{ top: '72px', height: stopPosition ? `${stopPosition - 72}px` : '100%' }}
          />
          
          {/* Animated Fill Line */}
          <motion.div 
            className="absolute left-[1.375rem] md:left-1/2 w-[2px] bg-accent -translate-x-1/2 origin-top z-0"
            style={{ top: '72px', height: lineHeight }}
          />

          {/* Glowing Dot travelling down */}
          <motion.div
            className="absolute left-[1.375rem] md:left-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_rgba(59,130,246,1)] z-20"
            style={{ top: dotPosition }}
          />

          <div className="flex flex-col gap-8 md:gap-10 relative z-10 mt-8">
            {timelineData.map((item, index) => {
              // Alternate sides on desktop
              const isEven = index % 2 === 0;
              const isLast = index === timelineData.length - 1;
              
              return (
                <div 
                  key={index} 
                  ref={isLast ? lastItemRef : null}
                  className="flex relative w-full"
                >
                  
                  {/* Static Hollow Dot (Mobile & Desktop) */}
                  <div className="absolute left-[1.375rem] md:left-1/2 top-10 w-4 h-4 rounded-full bg-background border-2 border-border-color -translate-x-1/2 -translate-y-1/2 z-10" />

                  {/* Card Content */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    className={`w-full md:w-[calc(50%-3rem)] pl-12 md:pl-0 ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}
                  >
                    <div className={`bg-card-bg border border-border-color rounded-3xl p-6 md:p-8 hover:shadow-md hover:border-accent transition-colors duration-300 ${isEven ? 'md:mr-4' : 'md:ml-4'}`}>
                      <div className="flex flex-col mb-4 items-start">
                        {item.duration && (
                          <span className="text-xs text-text-muted font-medium mb-2 uppercase tracking-wider">{item.duration}</span>
                        )}
                        <h3 className="text-xl md:text-2xl font-bold font-display text-text-main leading-tight">{item.role}</h3>
                        <span className="text-accent font-medium mt-1">{item.company}</span>
                      </div>
                      
                      <ul className="space-y-3 mt-4 text-left">
                        {item.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-text-muted shrink-0 mt-2 opacity-50" />
                            <span className="text-text-main text-sm leading-relaxed max-w-sm">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

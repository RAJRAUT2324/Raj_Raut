import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { ArrowUpRight, Lock } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const [imageIndex, setImageIndex] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setImageIndex((prev) => prev + 1);
    }, 4000); // Crossfade every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-background min-h-screen flex flex-col justify-center border-t border-border-color">
      <div className="container mx-auto mb-16 text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-display font-bold uppercase">Where Did My Time Go?</h2>
        <p className="text-text-muted mt-4 max-w-lg">
          A showcase of my recent projects focusing on scalable backends, artificial intelligence, and interactive experiences.
        </p>
      </div>

      <div className="container mx-auto h-[600px] md:h-[450px] flex flex-col md:flex-row gap-2 w-full">
        {projects.map((project, index) => {
          const isExpanded = hoveredIndex === index;
          
          return (
            <motion.div
              key={project.id}
              className={cn(
                "relative rounded-[2rem] overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] w-full md:h-full md:w-auto",
                isExpanded ? "flex-[5] lg:flex-[6]" : "flex-[1] min-h-[70px] md:min-h-0 min-w-0 md:min-w-[80px]"
              )}
              onMouseEnter={() => setHoveredIndex(index)}
              onClick={() => setHoveredIndex(index)}
            >
              {/* Gradient Background (provides color when collapsed, or full background if no image) */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-br transition-opacity duration-500",
                project.gradient,
                isExpanded && !(project.images && project.images.length > 0) ? "opacity-100" : "opacity-30"
              )} />

              {/* Image Background (only visible when expanded) */}
              {project.images && project.images.length > 0 && (
                <div 
                  className={cn(
                    "absolute inset-0 transition-all duration-700",
                    isExpanded ? "scale-105 opacity-100 delay-100" : "opacity-0 scale-100 pointer-events-none"
                  )}
                >
                  {project.images.map((img, imgIdx) => (
                    <div 
                      key={img}
                      className={cn(
                        "absolute inset-0 bg-cover bg-top bg-no-repeat transition-opacity duration-1000",
                        (imageIndex % project.images!.length) === imgIdx ? "opacity-100" : "opacity-0"
                      )}
                      style={{ backgroundImage: `url(${img})` }}
                    />
                  ))}
                  {/* Always use a black-based gradient since the text above it is explicitly text-white */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/20 opacity-90 z-10" />
                </div>
              )}
              
              {/* Neutral overlay for text readability in collapsed state */}
              <div className={cn(
                "absolute inset-0 bg-card-bg/50 backdrop-blur-sm transition-opacity duration-500",
                isExpanded ? "opacity-0" : "opacity-100"
              )} />

              {/* Collapsed Title */}
              <div 
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-opacity duration-500",
                  isExpanded ? "opacity-0 pointer-events-none" : "opacity-100 delay-200"
                )}
              >
                <div className="whitespace-nowrap md:-rotate-90 text-lg md:text-xl font-display font-medium tracking-wider text-text-muted">
                  {project.title}
                </div>
              </div>

              {/* Expanded Content */}
              <div 
                className={cn(
                  "absolute inset-0 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-500",
                  isExpanded ? "opacity-100 delay-300" : "opacity-0 pointer-events-none"
                )}
              >
                <div className="flex justify-between items-start w-full">
                  <span className="px-4 py-1.5 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-white text-sm font-medium">
                    {project.category}
                  </span>
                  
                  {project.confidential ? (
                    <div className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center">
                      <Lock size={20} className="text-white" />
                    </div>
                  ) : (
                    <a 
                      href={project.github || project.link} 
                      target="_blank" 
                      rel="noreferrer"
                      className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <ArrowUpRight size={24} />
                    </a>
                  )}
                </div>

                <div className="w-full">
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="text-white/80 text-lg max-w-md mb-8">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                      <span 
                        key={tech}
                        className="px-4 py-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-white text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

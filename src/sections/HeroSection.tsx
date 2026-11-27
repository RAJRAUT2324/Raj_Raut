import { motion } from 'framer-motion';
import { socials } from '../data/socials';
import { useEffect, useState } from 'react';

const roles = [
  "MERN Stack Developer", 
  "Java Full Stack Developer", 
  "GenAI Engineer", 
  "DSA Enthusiast", 
  "Google Student Ambassador '26-27'", 
  "AWS Student Builder Campus Leader '26-27'"
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="intro" className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 md:px-12 overflow-hidden bg-background">
      
      {/* Main Content Container */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 w-full max-w-7xl mx-auto z-10 relative mt-4 lg:mt-0">
        
        {/* Left Text Block */}
        <div className="flex-1 flex flex-col w-full items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          
          {/* Status Pill - Now flows naturally above the name */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-border-color bg-card-bg/50 backdrop-blur-sm text-sm text-text-main w-fit mb-6 lg:mb-8"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="text-[18vw] sm:text-[14vw] lg:text-[10vw] leading-[0.9] font-display font-bold uppercase tracking-tighter flex flex-col items-center lg:items-start"
          >
            <span className="text-text-main">Raj</span>
            <span 
              className="text-transparent" 
              style={{ 
                WebkitTextStroke: '1px var(--text-muted)',
                opacity: 0.8 
              }}
            >
              Raut
            </span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 flex flex-col gap-4 items-center lg:items-start w-full"
          >
            <div className="h-8 md:h-10 overflow-hidden">
              <motion.div
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl font-medium text-text-muted"
              >
                {roles[roleIndex]}
              </motion.div>
            </div>
            <p className="max-w-md text-text-muted/80 text-base md:text-lg">
              Exploring backend systems, scalability, and AI. I build high-impact applications and document my journey on YouTube.
            </p>
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
              <a 
                href="https://github.com/RAJRAUT2324/Raj_Raut/blob/main/src/assets/Raj_Raut_Resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-8 py-3.5 rounded-full bg-[var(--text-main)] text-[var(--bg-main)] font-medium hover:scale-105 transition-transform"
              >
                View Resume
              </a>
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLScejMKI1YtDjizTis03waQTm3WQBVndG9pWc0WCqOoXEjNOgA/viewform?usp=publish-editor" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-8 py-3.5 rounded-full border border-[var(--text-main)] text-[var(--text-main)] hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] transition-all"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait & Decor */}
        <div className="flex-1 flex flex-col justify-center items-center w-full order-1 lg:order-2 mt-8 lg:mt-0 z-0">
          
          <div className="relative w-full h-[380px] sm:h-[450px] lg:h-[65vh] flex items-center justify-center">
            
            {/* Desktop Floating Badges */}
            <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
              {socials.map((social, index) => {
                const positions = [
                  "top-[15%] left-[2%]",
                  "top-[20%] right-[2%]",
                  "top-[50%] -left-[6%]",
                  "top-[45%] -right-[6%]",
                  "bottom-[25%] left-[5%]",
                  "bottom-[25%] -right-[2%]", // Twitter pushed further out
                  "top-[5%] right-[15%]"      // Email pushed further out
                ];
                const delays = ["0s", "1.2s", "0.5s", "1.8s", "0.9s", "2.1s", "1.5s"];
                const durations = ["3s", "4s", "3.5s", "4.5s", "3.2s", "3.8s", "4.2s"];
                
                const Icon = social.icon;
                return (
                  <div 
                    key={social.name}
                    className={`absolute ${positions[index % positions.length]} pointer-events-auto`}
                    style={{
                      animation: `float-badge ${durations[index % 7]} ease-in-out infinite`,
                      animationDelay: delays[index % 7],
                    }}
                  >
                    <a 
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative flex items-center justify-center w-14 h-14 rounded-2xl bg-card-bg border border-border-color shadow-lg hover:shadow-xl transition-all hover:scale-110 motion-reduce:animate-none hover:[animation-play-state:paused]"
                    >
                      <Icon className="w-6 h-6 text-text-muted group-hover:text-text-main transition-colors" />
                      {/* Tooltip */}
                      <span className="absolute -top-10 px-3 py-1.5 bg-text-main text-background text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {social.name}
                      </span>
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 flex items-center justify-center pointer-events-none">
              <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full blur-[60px] md:blur-[80px] bg-[rgba(60,90,220,0.12)] dark:bg-[rgba(90,130,255,0.25)]"></div>
            </div>

            {/* Portrait Image */}
            <motion.img 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              src="/images/hero-portrait-solo-transparent.png"
              alt="Raj Raut"
              className="relative z-10 w-full h-full object-contain object-bottom portrait-shadow pointer-events-none [mask-image:linear-gradient(to_bottom,white_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,white_85%,transparent_100%)]"
            />
          </div>

          {/* Mobile Static Badges Row */}
          <div className="flex lg:hidden flex-wrap justify-center gap-4 mt-8 w-full z-20">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a 
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-2xl bg-card-bg border border-border-color shadow-md hover:shadow-lg transition-all active:scale-95"
                  title={social.name}
                >
                  <Icon className="w-5 h-5 text-text-muted" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

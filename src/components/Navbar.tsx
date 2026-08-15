import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { name: 'Intro', href: '#intro' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.current?.observe(el);
    });

    return () => observer.current?.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-md py-3 shadow-sm border-b border-border-color' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a 
          href="#intro" 
          onClick={(e) => handleLinkClick(e, '#intro')}
          className="font-display font-bold text-xl tracking-tight text-text-main hover:opacity-80 transition-opacity"
        >
          Raj Raut<span className="text-accent">.</span>
        </a>
        
        <nav className="hidden lg:flex items-center gap-2 text-sm font-medium">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`relative px-4 py-2 rounded-full transition-colors duration-200 ${
                activeSection === link.href.substring(1) 
                  ? 'text-[var(--bg-main)]' 
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {activeSection === link.href.substring(1) && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 bg-[var(--text-main)] rounded-full -z-10"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.name}</span>
            </a>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScejMKI1YtDjizTis03waQTm3WQBVndG9pWc0WCqOoXEjNOgA/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[var(--text-main)] text-[var(--bg-main)] rounded-full font-medium text-sm hover:scale-105 transition-transform"
          >
            Let's talk
          </a>
        </div>
      </div>
    </motion.header>
  );
}

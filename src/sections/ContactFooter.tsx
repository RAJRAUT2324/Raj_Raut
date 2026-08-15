import { socials } from '../data/socials';
import { ArrowUpRight } from 'lucide-react';

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative pt-32 pb-12 px-6 md:px-12 bg-background overflow-hidden border-t border-border-color">
      <div className="container mx-auto z-10 relative">
        {/* Let's Talk Hero Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-border-color pb-12">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold uppercase tracking-tight">Let's Talk</h2>
            <p className="text-text-muted mt-4 text-lg max-w-sm">
              Open for new opportunities, freelance projects, and collaborations.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 shrink-0">
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLScejMKI1YtDjizTis03waQTm3WQBVndG9pWc0WCqOoXEjNOgA/viewform?usp=publish-editor" 
              target="_blank" rel="noreferrer"
              className="px-8 py-4 rounded-full bg-text-main text-background font-medium hover:scale-105 transition-transform flex items-center gap-2"
            >
              Contact Me <ArrowUpRight size={20} />
            </a>
            <a 
              href="mailto:rautg7230@gmail.com" 
              className="px-8 py-4 rounded-full border border-border-color hover:border-text-main transition-colors flex items-center gap-2 text-text-main"
            >
              Email <ArrowUpRight size={20} />
            </a>
            <a 
              href="https://wa.me/918261800389"
              target="_blank" rel="noreferrer"
              className="px-8 py-4 rounded-full border border-border-color hover:border-text-main transition-colors flex items-center gap-2 text-text-main"
            >
              WhatsApp <ArrowUpRight size={20} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Left Column: Bio */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Bio Card */}
            <div className="p-8 rounded-3xl bg-card-bg border border-border-color relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-accent to-purple-500 mb-6" />
                <h4 className="text-xl font-display font-medium mb-2">Raj Raut</h4>
                <p className="text-text-muted mb-6">
                  Software developer blending backend scalability with AI innovation.
                </p>
                <div className="flex gap-4">
                  {socials.slice(0, 4).map(social => {
                    const Icon = social.icon;
                    return (
                      <a 
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-text-muted hover:text-text-main transition-colors"
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Links */}
          <div className="lg:col-span-7 flex justify-between lg:justify-end gap-16 lg:gap-32">
            <div className="flex flex-col gap-6">
              <h4 className="text-lg font-display font-medium text-text-muted">Navigation</h4>
              <nav className="flex flex-col gap-4">
                <a href="#about" className="text-lg hover:text-text-main hover:translate-x-1 transition-all">About</a>
                <a href="#work" className="text-lg hover:text-text-main hover:translate-x-1 transition-all">Work</a>
                <a href="#experience" className="text-lg hover:text-text-main hover:translate-x-1 transition-all">Experience</a>
              </nav>
            </div>
            
            <div className="flex flex-col gap-6">
              <h4 className="text-lg font-display font-medium text-text-muted">Connect</h4>
              <nav className="flex flex-col gap-4">
                {socials.map(social => (
                  <a 
                    key={social.name}
                    href={social.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-lg hover:text-text-main hover:translate-x-1 transition-all flex items-center gap-2"
                  >
                    {social.name} <ArrowUpRight size={16} className="opacity-50" />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border-color">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Raj Raut. All rights reserved.
          </p>
          
          <div className="mt-4 md:mt-0 relative group cursor-pointer">
            <div className="px-4 py-2 rounded-full border border-border-color text-sm text-text-muted group-hover:text-text-main transition-colors bg-card-bg">
              Made with ❤️ by Raj Raut ♠
            </div>
            {/* Easter Egg Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-text-main text-background text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Thanks for scrolling!
            </div>
          </div>
        </div>
      </div>

      {/* Huge Background Watermark */}
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none overflow-hidden z-0">
        <h1 className="text-[20vw] font-display font-bold text-black/[0.03] dark:text-white/[0.02] whitespace-nowrap tracking-tighter uppercase">
          Raj Raut
        </h1>
      </div>
    </footer>
  );
}

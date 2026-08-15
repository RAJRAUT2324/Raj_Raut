import PortraitGallery from '../components/PortraitGallery';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-background border-t border-border-color">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left: About Text */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-8">About Me</h2>
            <div className="space-y-6 text-text-muted text-lg max-w-2xl mx-auto lg:mx-0">
              <p>
                I am a passionate software developer with a strong focus on backend systems, AI integration, and scalable architecture. My journey started with a deep curiosity about how large-scale applications work, and it quickly evolved into a dedicated career path.
              </p>
              <p>
                Beyond coding, I'm deeply interested in the tech community. Whether it's serving as a Google Student Ambassador, leading campus initiatives as an AWS Student Builder, or documenting my learnings on YouTube, I believe in growing alongside a community of builders.
              </p>
              <p>
                My goal is simple: build high-impact applications that solve real-world problems and share the knowledge I acquire along the way.
              </p>
            </div>
          </div>

          {/* Right: Portrait Gallery */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end shrink-0">
            <PortraitGallery />
          </div>

        </div>
      </div>
    </section>
  );
}

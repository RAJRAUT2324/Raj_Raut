import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "AI Automation",
    desc: "Intelligent systems that save time and maximize conversions.",
    gradient: "from-blue-500/10 to-indigo-500/10 border-blue-500/20",
    features: [
      "Intelligent Chatbots (WhatsApp, IG, Website)",
      "Customer Support Automation",
      "Lead Generation & CRM Workflows",
      "Zero-Touch Appointment Booking"
    ]
  },
  {
    title: "Web Development",
    desc: "Fast, SEO-optimized, and impeccably designed experiences.",
    gradient: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20",
    features: [
      "Premium Business Portfolios",
      "High-Conversion Landing Pages",
      "High-Performance E-commerce Architectures",
      "Fully Custom Web Applications"
    ]
  },
  {
    title: "Design & Content",
    desc: "Brand identities and multimedia content built for the modern digital consumer.",
    gradient: "from-purple-500/10 to-fuchsia-500/10 border-purple-500/20",
    features: [
      "Video Editing (Reels / YouTube / Ads)",
      "Click-Worthy Thumbnail Design",
      "Logo & Corporate Branding",
      "High-Engagement Social Media Posts"
    ]
  },
  {
    title: "Final Year Projects",
    desc: "Industry-level academic projects with complete support, source to viva.",
    gradient: "from-orange-500/10 to-amber-500/10 border-orange-500/20",
    features: [
      "Full Source Code + Documentation (Report, PPT, Synopsis)",
      "Explanation Sessions + Viva Preparation",
      "Personalized Team Guidance",
      "Lifetime Technical Support"
    ]
  }
];

const techStacks = [
  "AI & ML", "Generative AI & RAG", "MERN / Full Stack", 
  "Java Spring Full Stack Dev", "Cloud & DevOps", "Python", 
  "IoT", "REST APIs"
];

export default function MyServicesSection() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-background border-t border-border-color">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">Services</h2>
          <p className="text-text-muted mt-4 max-w-lg">
            End-to-end solutions across AI, web, design, and academic project development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 md:p-10 rounded-[2rem] bg-gradient-to-br ${svc.gradient} border flex flex-col hover:-translate-y-1 transition-transform duration-300 shadow-sm`}
            >
              <h3 className="text-2xl font-display font-bold text-text-main uppercase mb-2 tracking-tight">{svc.title}</h3>
              <p className="text-text-muted mb-8 leading-relaxed font-medium">{svc.desc}</p>
              
              <ul className="space-y-4 mt-auto">
                {svc.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-text-main shrink-0 mt-0.5 opacity-40" />
                    <span className="text-text-main text-sm md:text-base leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-4xl mx-auto">
          {techStacks.map((stack, i) => (
            <span 
              key={i}
              className="px-5 py-2.5 rounded-full bg-[#111] dark:bg-white text-white dark:text-black text-sm font-medium shadow-sm"
            >
              {stack}
            </span>
          ))}
        </div>

        <div className="flex justify-center">
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLScejMKI1YtDjizTis03waQTm3WQBVndG9pWc0WCqOoXEjNOgA/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--text-main)] text-[var(--bg-main)] font-medium hover:scale-105 transition-transform"
            >
              Let's Talk <ArrowUpRight className="w-5 h-5" />
            </a>
        </div>
      </div>
    </section>
  );
}

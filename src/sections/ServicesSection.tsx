import { motion } from 'framer-motion';
import { Code2, Target, CheckCircle2 } from 'lucide-react';

const techStacks = [
  "AI & Machine Learning Projects",
  "Generative AI & RAG Solutions",
  "Web Development (MERN / Full Stack)",
  "Mobile App Development",
  "Cloud & DevOps Projects",
  "Python, Java, Django, IoT, REST APIs & more"
];

const whatYouGet = [
  "Final Year Project Development with Complete Source Code",
  "Documentation (Report, PPT & Synopsis)",
  "Project Explanation Sessions (2 Sessions)",
  "Viva Preparation & Support",
  "Personalized Guidance for the Whole Team",
  "Industry-Level, Practical & Hands-on Projects",
  "Affordable Pricing with End-to-End Support",
  "Lifetime Technical Assistance"
];

export default function ServicesSection() {
  return (
    <section id="offerings" className="py-24 px-6 md:px-12 bg-background border-t border-border-color">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                <Code2 size={24} />
              </div>
              <h3 className="text-3xl font-display font-bold text-white uppercase">Tech Stacks We Offer</h3>
            </div>
            <div className="space-y-4">
              {techStacks.map((stack, i) => (
                <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-card-bg border border-border-color hover:border-accent transition-colors">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
                  <span className="text-text-main font-medium">{stack}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                <Target size={24} />
              </div>
              <h3 className="text-3xl font-display font-bold text-white uppercase">What You Get</h3>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {whatYouGet.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-card-bg border border-border-color">
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-text-main leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

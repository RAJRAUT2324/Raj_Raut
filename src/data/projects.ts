export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  gradient: string;
  link?: string;
  github?: string;
  icon?: string;
  confidential?: boolean;
  images?: string[];
}

export const projects: Project[] = [
  {
    id: 'gearguide',
    title: 'GearGuide',
    category: 'GenAI / Full Stack',
    description: 'Enterprise inventory machine and maintenance tracking portal powered by a Superior AI Agent.',
    techStack: ['React', 'GenAI', 'Full Stack', 'LLM', 'AI/ML'],
    gradient: 'from-blue-600 to-indigo-900',
    link: 'https://gearguide3.netlify.app/',
    images: [
      '/images/projects/gearguide_1.png',
      '/images/projects/gearguide_2.png',
      '/images/projects/gearguide_3.png',
      '/images/projects/gearguide_4.png'
    ]
  },
  {
    id: 'urbanpulse',
    title: 'UrbanPulse',
    category: 'Smart City / Mapping',
    description: 'Smart urban grievance platform with real-time satellite mapping, GPS integration, and neural governance data analytics.',
    techStack: ['React', 'Mapping API'],
    gradient: 'from-orange-500 to-amber-700',
    link: 'https://urbanpluse.netlify.app/',
    images: [
      '/images/projects/urbanpulse_1.png',
      '/images/projects/urbanpulse_2.png',
      '/images/projects/urbanpulse_3.png',
      '/images/projects/urbanpulse_4.png'
    ]
  },
  {
    id: 'ai-tandp',
    title: 'AI T&P Cell',
    category: 'MERN Stack',
    description: 'AI-powered Training & Placement Cell platform facilitating student placements, mock interviews, and AI-driven readiness training.',
    techStack: ['React', 'Node.js', 'MongoDB', 'AI/ML'],
    gradient: 'from-blue-600 to-sky-400',
    link: 'https://tandp.netlify.app/',
    images: [
      '/images/projects/tandp_1.png',
      '/images/projects/tandp_2.png',
      '/images/projects/tandp_3.png'
    ]
  },
  {
    id: 'publisher-trust',
    title: 'PublisherTrust AI',
    category: 'AI / Full Stack',
    description: 'Full stack editorial trust engine that tracks corrections across versions and ensures mathematical confidence for printing.',
    techStack: ['Python', 'Java', 'Full Stack', 'AI'],
    gradient: 'from-purple-600 to-indigo-500',
    link: 'https://publisherai.netlify.app/',
    images: [
      '/images/projects/publisher_1.png',
      '/images/projects/publisher_2.png',
      '/images/projects/publisher_3.png'
    ]
  },
  {
    id: 'java-fullstack',
    title: 'Java Fullstack Project',
    category: 'Coming Soon',
    description: 'An upcoming comprehensive full-stack enterprise application built with Java.',
    techStack: ['Java', 'Spring Boot', 'React', 'Full Stack'],
    gradient: 'from-gray-800 to-slate-900',
  },
  {
    id: 'genai-project',
    title: 'GenAI Project',
    category: 'Coming Soon',
    description: 'An upcoming generative AI project focusing on advanced models and prompt engineering.',
    techStack: ['Python', 'GenAI', 'LLM'],
    gradient: 'from-gray-800 to-slate-900',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst Project',
    category: 'Coming Soon',
    description: 'An upcoming data analytics project featuring complex datasets and insightful visualizations.',
    techStack: ['Data Analysis', 'Visualization', 'Python'],
    gradient: 'from-gray-800 to-slate-900',
  }
];

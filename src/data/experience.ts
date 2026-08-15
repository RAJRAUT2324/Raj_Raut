export interface Experience {
  id: string;
  role: string;
  company: string;
  date: string;
  description: string;
  tags?: string[];
}

export const experienceData: Experience[] = [
  {
    id: 'urumi',
    role: 'Mobile Application Developer',
    company: 'Urumi.ai',
    date: 'Present',
    description: 'Developing high-performance cross-platform mobile applications. Integrating AI-powered features and ensuring smooth UX.',
    tags: ['Mobile', 'Flutter', 'AI Integration'],
  }
];

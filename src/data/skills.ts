export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'C++', 'Dart', 'Swift'],
  },
  {
    title: 'Web & Backend',
    skills: ['React', 'FastAPI', 'Node.js', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Mobile',
    skills: ['Flutter', 'React Native'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'Docker', 'VPS Deployment', 'CI/CD', 'Linux'],
  }
];

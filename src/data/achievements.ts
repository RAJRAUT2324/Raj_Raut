export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  link?: string;
}

export const achievementsData: Achievement[] = [
  {
    id: 'hackathon-win',
    title: 'First Place - AI Hackathon',
    organization: 'Tech Innovators',
    date: '2025',
    description: 'Built an autonomous AI agent capable of managing personal schedules and routing complex emails within 48 hours.',
  },
  {
    id: 'cert-aws',
    title: 'AWS Certified Solutions Architect',
    organization: 'Amazon Web Services',
    date: '2024',
    description: 'Validated expertise in designing distributed, scalable, and secure systems on the AWS platform.',
  },
  {
    id: 'youtube-milestone',
    title: '10k Subscribers',
    organization: 'YouTube',
    date: '2024',
    description: 'Reached a major milestone documenting my coding journey, system design practice, and AI experiments.',
  }
];

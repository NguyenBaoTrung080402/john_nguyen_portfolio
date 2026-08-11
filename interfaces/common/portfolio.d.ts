interface IDeveloperStat {
  label: string;
  value: string;
  suffix: string;
}

interface IDeveloperStrength {
  title: string;
  desc: string;
}

interface IDeveloperProfile {
  name: string;
  alias: string;
  title: string;
  subtitle: string;
  location: string;
  status: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  stats: IDeveloperStat[];
  strengths: IDeveloperStrength[];
}

interface ISkillItem {
  name: string;
  category: string;
  level: number;
  icon: string;
  accent: string;
}

interface IExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  accent: string;
}

interface IProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  role: string;
  teamSize: string;
  period: string;
  description: string;
  architecture: string;
  highlights: string[];
  techStack: string[];
  accent: string;
  metrics: string;
  liveDemo: string;
  githubRepo: string;
}

export type SectionId =
  | 'about'
  | 'academic'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'links'
  | 'languages'
  | 'tools'
  | 'achievements'
  | 'lets-connect'
  | 'goals';

export interface NavItem {
  id: SectionId;
  label: string;
  shortDesc: string;
  iconName: string;
  row: 1 | 2;
}

export interface ProfileInfo {
  name: string;
  title: string;
  avatar?: string;
  status: string;
  phone: string;
  email: string;
  location: string;
  timezone: string;
  bio: string;
  summary: string;
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  socials: {
    platform: string;
    url: string;
    username: string;
    icon: string;
  }[];
}

export interface AcademicItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  location: string;
  description: string;
  highlights: string[];
  keyCourses: string[];
  researchTopic?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyType: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  summary: string;
  achievements: string[];
  technologies: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
}

export interface SkillItem {
  name: string;
  highlight: string;
  category: 'ai-ml' | 'engineering' | 'architecture' | 'leadership';
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullOverview: string;
  architectureDetails: string[];
  tags: string[];
  category: 'GPU Computing' | 'Applied AI' | 'Systems' | 'Hardware Design' | 'Edge AI & CV';
  stars?: string;
  metrics?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: 'Live Beta' | 'Open Source' | 'In Progress';
}

export interface LinkItem {
  id: string;
  title: string;
  category: string;
  url: string;
  description: string;
  badge?: string;
  icon: string;
}

export interface LanguageItem {
  name: string;
  type: 'programming' | 'spoken';
  proficiency: string;
  context: string;
  favoriteFrameworks?: string[];
}

export interface ToolItem {
  name: string;
  category: 'AI & ML Frameworks' | 'Cloud & Distributed' | 'Development & DevSecOps' | 'Edge & Embedded';
  useCase: string;
  icon?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: 'Hackathon' | 'Research' | 'Venture' | 'Open Source';
  description: string;
  metric?: string;
  badge: string;
}

export interface GoalItem {
  id: string;
  period: 'Now';
  title: string;
  category: 'AI Tech' | 'Venture' | 'Open Source' | 'Personal';
  description: string;
  status: 'In Progress' | 'Planned' | 'Milestone';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
  stars?: number;
  forks?: number;
  featured?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  logo?: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
  tags: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'devops' | 'tools' | 'languages';
  icon?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  image?: string;
  content: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
}

export interface GitHubStats {
  repos: number;
  commits: number;
  stars: number;
  followers: number;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  location: string;
  avatar: string;
  gallery?: string[];
  about: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
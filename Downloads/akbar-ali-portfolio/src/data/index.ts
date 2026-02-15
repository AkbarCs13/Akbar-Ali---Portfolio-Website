import { Project, Experience, Skill, Testimonial, SocialLink } from '@/types';

export const personalInfo = {
  name: 'Akbar Ali',
  title: 'Junior Software Engineer',
  tagline: 'Building modern, scalable applications with a focus on clean code and user experience',
  email: 'akbar.cs13@gmail.com',
  location: 'Pakistan',
  avatar: 'https://github.com/AkbarCs13.png',
  gallery: [
    'https://github.com/AkbarCs13.png',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces',
  ],
  about: `I'm an aspiring Junior Software Engineer with a passion for creating impactful web applications. I specialize in building responsive, user-friendly interfaces and robust backend systems using modern technologies like React, Node.js, and TypeScript.

My journey in software development is fueled by a desire to solve complex problems and a dedication to writing clean, maintainable code. I am constantly learning and adapting to new technologies to stay at the forefront of the industry.

As a junior developer, I bring enthusiasm, a strong work ethic, and a fresh perspective to every project I work on. I'm eager to contribute to innovative teams and grow as a professional in the tech industry.`,
};

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/AkbarCs13',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/akbaralirind/',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:akbar.cs13@gmail.com',
    icon: 'mail',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/AkbarCs13',
    stars: 128,
    forks: 42,
    featured: true,
  },
  {
    id: '2',
    title: 'AI-Powered Analytics Dashboard',
    description: 'Real-time data visualization platform with AI-driven insights and customizable widgets for enterprise clients.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['React', 'TypeScript', 'Python', 'TensorFlow', 'AWS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/AkbarCs13',
    stars: 256,
    forks: 68,
    featured: true,
  },
  {
    id: '3',
    title: 'Healthcare Management System',
    description: 'HIPAA-compliant healthcare platform for patient records management, appointment scheduling, and telemedicine.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/AkbarCs13',
    stars: 189,
    forks: 53,
    featured: true,
  },
  {
    id: '4',
    title: 'Social Media Analytics Tool',
    description: 'Comprehensive social media monitoring and analytics platform with sentiment analysis and competitor tracking.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'Elasticsearch', 'Redis', 'RabbitMQ'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/AkbarCs13',
    stars: 167,
    forks: 45,
    featured: false,
  },
  {
    id: '5',
    title: 'FinTech Payment Gateway',
    description: 'Secure payment processing system with multi-currency support, fraud detection, and real-time transaction monitoring.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Terraform'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/AkbarCs13',
    stars: 203,
    forks: 58,
    featured: false,
  },
  {
    id: '6',
    title: 'Real-Time Collaboration Tool',
    description: 'Team collaboration platform with real-time document editing, video conferencing, and project management features.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
    tags: ['React', 'Socket.io', 'WebRTC', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/AkbarCs13',
    stars: 145,
    forks: 38,
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'Tech Solutions',
    position: 'Junior Full Stack Developer',
    startDate: '2023',
    endDate: 'Present',
    description: 'Working on developing and maintaining web applications using modern technologies.',
    achievements: [
      'Assisted in the development of 3 major web applications',
      'Optimized frontend performance, reducing initial load time by 20%',
      'Collaborated with senior developers to implement RESTful APIs',
      'Participated in daily stand-ups and code reviews to ensure high-quality code',
    ],
    tags: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: '2',
    company: 'Freelance Projects',
    position: 'Web Developer',
    startDate: '2022',
    endDate: '2023',
    description: 'Designed and built custom websites for various clients.',
    achievements: [
      'Delivered 5+ responsive websites using React and Tailwind CSS',
      'Integrated payment gateways and contact forms for e-commerce clients',
      'Ensured cross-browser compatibility and SEO optimization for all projects',
    ],
    tags: ['React', 'JavaScript', 'CSS', 'HTML'],
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 85, category: 'frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend' },
  { name: 'Redux', level: 85, category: 'frontend' },
  
  // Backend
  { name: 'Node.js', level: 90, category: 'backend' },
  { name: 'Python', level: 80, category: 'backend' },
  { name: 'PostgreSQL', level: 85, category: 'backend' },
  { name: 'MongoDB', level: 80, category: 'backend' },
  { name: 'GraphQL', level: 75, category: 'backend' },
  
  // DevOps & Cloud
  { name: 'AWS', level: 85, category: 'devops' },
  { name: 'Docker', level: 90, category: 'devops' },
  { name: 'Kubernetes', level: 80, category: 'devops' },
  { name: 'CI/CD', level: 85, category: 'devops' },
  { name: 'Terraform', level: 75, category: 'devops' },
  
  // Tools & Others
  { name: 'Git', level: 95, category: 'tools' },
  { name: 'Jest', level: 85, category: 'tools' },
  { name: 'Webpack', level: 80, category: 'tools' },
  { name: 'Figma', level: 70, category: 'tools' },
  
  // Languages
  { name: 'JavaScript', level: 95, category: 'languages' },
  { name: 'TypeScript', level: 90, category: 'languages' },
  { name: 'Python', level: 80, category: 'languages' },
  { name: 'Java', level: 70, category: 'languages' },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    position: 'CTO',
    company: 'TechFlow Solutions',
    content: 'Akbar is an exceptional engineer who consistently delivers high-quality work. His technical expertise and problem-solving skills have been instrumental in our platform\'s success.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Chen',
    position: 'Product Manager',
    company: 'InnovateHub Inc.',
    content: 'Working with Akbar was a pleasure. He not only writes clean, efficient code but also brings valuable insights to product strategy and architecture decisions.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    position: 'Engineering Lead',
    company: 'StartupXYZ',
    content: 'Akbar\'s dedication to writing maintainable code and mentoring team members is outstanding. He\'s a true asset to any engineering organization.',
    rating: 5,
  },
];

export const githubStats = {
  repos: 45,
  commits: 1250,
  stars: 850,
  followers: 230,
};
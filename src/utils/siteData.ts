import {
  Github,
  Linkedin,
  Mail,
  Zap
} from 'lucide-react';

export const sectionIds = ['home', 'about', 'skills', 'projects', 'timeline', 'contact'] as const;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'timeline', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
];

export const socialLinks = [
  {
    label: 'GitHub',
    url: 'https://github.com/anshuman-shukla',
    icon: Github
  },
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/anshuman-shukla',
    icon: Linkedin
  },
  {
    label: 'Instagram',
    url: 'https://instagram.com/anshuman.shukla',
    icon: Zap
  },
  {
    label: 'Email',
    url: 'mailto:anshumanshukla147@gmail.com',
    icon: Mail
  }
];

export const contactInfo = {
  email: 'anshumanshukla147@gmail.com',
  whatsapp: 'https://wa.me/91894682689',
  whatsappNumber: '+91894682689'
};

export const skillList = [
  { name: 'HTML', level: 88 },
  { name: 'CSS', level: 84 },
  { name: 'JavaScript', level: 86 },
  { name: 'React', level: 82 },
  { name: 'Tailwind CSS', level: 80 },
  { name: 'Node.js', level: 72 },
  { name: 'Python', level: 78 },
  { name: 'C++', level: 70 },
  { name: 'Git & GitHub', level: 88 },
  { name: 'AI/ML Basics', level: 74 }
];

export const techMarquee = ['React', 'Tailwind CSS', 'Python', 'Scikit-Learn', 'Node.js', 'Machine Learning', 'AWS', 'Git', 'Docker', 'AI'];

export const githubStats = [
  { label: 'Contributions', value: '520+' },
  { label: 'Repositories', value: '14' },
  { label: 'Stars', value: '180+' },
  { label: 'Followers', value: '240+' }
];

export const learningTopics = ['PyTorch', 'Data Engineering', 'MLOps', 'Next.js', 'Prompt Engineering'];

export const achievementCounters = [
  { label: 'AI Projects', value: 7 },
  { label: 'Competitive Events', value: 4 },
  { label: 'Certifications', value: 6 },
  { label: 'Open Source', value: 8 }
];

const projectOne = new URL('../assets/project-1.svg', import.meta.url).href;
const projectTwo = new URL('../assets/project-2.svg', import.meta.url).href;
const projectThree = new URL('../assets/project-3.svg', import.meta.url).href;
const projectFour = new URL('../assets/project-4.svg', import.meta.url).href;

export const projectCards = [
  {
    title: 'Smart Attendance System',
    description: 'AI-powered attendance tracker with face recognition and real-time reports.',
    image: projectOne,
    live: 'https://example.com/smart-attendance',
    github: 'https://github.com/anshuman-shukla/smart-attendance',
    tags: ['AI', 'React', 'Python']
  },
  {
    title: 'NeuroLearn AI Platform',
    description: 'Interactive learning portal with adaptive AI-driven modules and analytics.',
    image: projectTwo,
    live: 'https://example.com/neurolearn',
    github: 'https://github.com/anshuman-shukla/neurolearn',
    tags: ['ML', 'Node.js', 'Tailwind']
  },
  {
    title: 'Customer Churn Prediction System',
    description:
      'A machine learning based system that predicts customer churn using data analysis and predictive modeling to help businesses improve customer retention.',
    image: projectThree,
    live: 'https://example.com/churn-prediction',
    github: 'https://github.com/anshuman-shukla/customer-churn-prediction',
    tags: ['Python', 'Machine Learning', 'Pandas', 'Scikit-Learn', 'React']
  },
  {
    title: 'Multiplayer Battle Game Concept',
    description: 'Futuristic combat demo demonstrating game logic and UI design concepts.',
    image: projectFour,
    live: 'https://example.com/battle-game',
    github: 'https://github.com/anshuman-shukla/battle-game-concept',
    tags: ['WebGL', 'React', 'Design']
  }
];

export const timelineItems = [
  {
    title: 'B.Tech Computer Science',
    subtitle: 'XYZ Institute of Technology',
    date: '2023 - Present',
    details: 'Building systems with a focus on AI, software engineering, and scalable web experiences.'
  },
  {
    title: 'AI & Web Development',
    subtitle: 'Skill learning journey',
    date: '2024',
    details: 'Explored neural networks, modern front-end frameworks, and efficient backend patterns.'
  },
  {
    title: 'Hackathon Participation',
    subtitle: '3+ hackathons',
    date: '2024',
    details: 'Collaborated across teams to ship rapid prototypes with clean UX and machine learning models.'
  },
  {
    title: 'Certifications',
    subtitle: 'AI, JavaScript, Cloud',
    date: '2024',
    details: 'Completed certifications focused on practical development, problem solving, and AI foundations.'
  }
];

export type Skill = typeof skillList[number];
export type Project = typeof projectCards[number];
export type TimelineItem = typeof timelineItems[number];

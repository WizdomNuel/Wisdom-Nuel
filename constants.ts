import { Github, Twitter, Linkedin, Mail, Layers, Globe, Cpu, Code } from 'lucide-react';
import { Project, Skill, NavItem, SocialLink } from './types';
import SureXchange from './context/SureXchange.png';
import nbuli from './context/nbuli.png';
import aiChatbot from './context/ai-chatbot.png';
import afritalk from './context/afritalk.png';

export const USER_INFO = {
  name: "Wisdom Nuel",
  tagline: "Building the Future in Technology",
  bio: "I am a visionary Full Stack Developer and Creative Technologist. I specialize in building immersive, high-performance web applications using cutting-edge technologies like React, Three.js, and Next.js. My mission is to bridge the gap between imagination and digital reality.",
  email: "info@wisdomnuel.com",
  github: "https://github.com/WizdomNuel",
  vercel: "https://vercel.com/wisdom-nuels-projects",
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: USER_INFO.github, icon: Github },
  { platform: 'Vercel', url: USER_INFO.vercel, icon: Layers },
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/wisdomnuel', icon: Linkedin }, // Placeholder based on name
  { platform: 'Email', url: `mailto:${USER_INFO.email}`, icon: Mail },
];

export const SKILLS: Skill[] = [
  { name: 'React', category: 'Frontend', level: 95 },
  { name: 'TypeScript', category: 'Frontend', level: 90 },
  { name: 'Three.js', category: 'Frontend', level: 85 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 95 },
  { name: 'Node.js', category: 'Backend', level: 80 },
  { name: 'Next.js', category: 'Frontend', level: 90 },
  { name: 'PostgreSQL', category: 'Backend', level: 75 },
  { name: 'Figma', category: 'Design', level: 70 },
];

export const PROJECTS: Project[] = [
  {
    id: 'afritalk',
    title: 'AfriTalk AI Platform',
    description: "AfriTalk AI Platform is a monorepo-based AI infrastructure designed specifically for African languages.\n\nProblem: Most large language models are optimized for Western languages. African languages—especially Nigerian languages—are poorly supported, resulting in literal translations, incorrect tone, and cultural mismatches. Developers face complexity when working directly with raw LLMs for these contexts.\n\nSolution: I built a foundational AI infrastructure layer that abstracts prompt engineering, cultural context, tone enforcement, and evaluation. It makes African-language AI usable, reliable, and developer-friendly via an SDK and API.\n\nArchitecture & Technical Decisions\n\nMonorepo Architecture\n\n1. afritalk-core (SDK): Core AI abstraction layer using Node.js/TypeScript. Abstracts prompt engineering for 10 Nigerian languages, enforcing native-speaker tone and cultural context.\n\n2. afritalk-api (API Service): Hosted HTTP interface with Bearer auth, rate limiting, and WhatsApp webhook support.\n\n3. afritalk-eval (Evaluation): Structured JSON output for fluency, cultural correctness, and tone accuracy metrics.\n\n4. afritalk-data & tokenizer: Pipelines for dataset ingestion and tokenizer training.\n\nKey Features\n• Language-specific prompt templates & cultural context injection\n• Clean SDK interface for developers\n• Voice transcription support\n• Comprehensive evaluation harness for quality and safety\n• Production-ready API service\n\nOutcome: Demonstrates ability to design complex AI infrastructure, build developer-facing SDKs, and handle culturally sensitive AI problems.",
    tags: ['AI Infrastructure', 'TypeScript', 'Node.js', 'SDK', 'OpenAI', 'Monorepo'],
    image: afritalk,
    demoUrl: 'https://github.com/WizdomNuel/afritalk-sdk',
    githubUrl: 'https://github.com/WizdomNuel/afritalk-sdk',
    featured: true,
  },
  {
    id: 'surexchange',
    title: 'SureXchange',
    description: "SureXchange is a web-based currency exchange platform focused on clarity, usability, and clean system design.\n\nArchitecture & Technical Decisions\n\nFrontend: React (modular, component-based architecture)\n\nAI Integration:\n• AI Bot 1: User assistance and guidance within the exchange interface\n• AI Bot 2: Contextual support for explanations, questions, and exchange-related queries\n\nState Management: Separation of UI state, exchange logic, and AI interaction logic\n\nAI Abstraction: AI bot logic isolated from UI components for maintainability\n\nAPI-Ready Design: Structured to integrate backend services, pricing APIs, and transaction systems\n\nDeployment: Vercel for fast iteration and production-grade hosting\n\nKey decisions:\n• Treating AI bots as first-class product features, not add-ons\n• Designing predictable data flow between UI actions and AI responses\n• Ensuring AI interactions enhance usability without overwhelming the user\n\nKey Features\n• Clean and intuitive currency exchange interface\n• Two AI bots providing real-time assistance and explanations\n• Modular component structure supporting future backend expansion\n• Responsive design across devices\n• Production-ready deployment pipeline",
    tags: ['React', 'Vercel', 'UI/UX', 'System Design', 'AI'],
    image: SureXchange,
    demoUrl: 'https://surexchange.vercel.app',
    githubUrl: 'https://github.com/WizdomNuel/SureXchange-Web',
    featured: true,
  },
  {
    id: 'nbulicvs',
    title: 'NBULICVS',
    description: "NBULICVS is a web-based platform for AI-driven CV analysis and institutional presentation.\n\nProblem: Many CV review processes are manual, inconsistent, and time-consuming. Candidates struggle to understand how their CV performs against expectations, while organizations lack quick, structured ways to evaluate CV quality and relevance.\n\nSolution: I built a clean, accessible platform that combines a professional institutional interface with an AI-powered CV analysis feature. The system allows users to upload or submit CV data and receive structured feedback generated through AI, helping them assess quality, structure, and relevance.\n\nOutcome: A live, production-ready application demonstrating the seamless integration of AI features into a user-facing product, focusing on usability and extensible frontend architecture.",
    tags: ['React', 'AI', 'Vercel', 'UI/UX'],
    image: nbuli,
    demoUrl: 'https://nbulicvs.vercel.app/',
    githubUrl: 'https://github.com/WizdomNuel/nbulicvs',
    featured: true,
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    description: "AI Chatbot is a web-based conversational AI interface designed for flexibility and seamless integration.\n\nProblem: Users increasingly expect conversational interfaces that can assist, guide, and automate responses to natural language queries. Many chatbot implementations are limited in context awareness, adaptability, or integration flexibility.\n\nSolution: I built a responsive, context-aware AI chatbot application that accepts user text input and generates intelligent responses in real time. The system is designed to be flexible, extensible, and easy to integrate into other applications or services.\n\nArchitecture & Technical Decisions\n\nFrontend: Next.js — modular component structure for UI and interaction logic\n\nAPI Integration: Connects to an AI service (OpenAI or equivalent) via well-structured REST calls\n\nConversation State: Maintains persistent session context for multi-turn interactions\n\nDeployment: Hosted on Vercel with CI/CD\n\nKey Features\n• Real-time conversational interface\n• Persistent context for multi-turn dialogue\n• Responsive layout optimized for desktop and mobile\n• Modular architecture supporting future integrations\n\nOutcome: Demonstrates ability to build production-friendly conversational UIs, integrate AI APIs cleanly, and manage state in non-trivial interaction flows.",
    tags: ['Next.js', 'React', 'AI', 'Vercel', 'OpenAI', 'UI/UX'],
    image: aiChatbot,
    demoUrl: 'https://ai-chatbot-nine-chi-45.vercel.app/',
    githubUrl: 'https://github.com/WizdomNuel/ai-chatbot',
    featured: true,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "CTO at TechFlow",
    content: "Wisdom is a rare breed of developer who understands both the technical deep-dive and the product vision. The dashboard he built for us didn't just look futuristic—it performed flawlessly under heavy load.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Founder, Orbital AI",
    content: "Working with Wisdom was a game-changer. He transformed our rough prototype into a production-ready SaaS platform in record time. His attention to detail on the frontend is unmatched.",
    avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Product Director",
    content: "The 3D interactive elements Wisdom integrated into our landing page increased our engagement time by 40%. He bridges the gap between creative design and engineering perfectly.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];
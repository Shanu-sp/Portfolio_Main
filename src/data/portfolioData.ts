export interface SocialLink {
  platform: 'github' | 'linkedin' | 'email' | 'phone'
  url: string
  label: string
}

export interface Profile {
  name: string
  title: string
  summary: string
  email: string
  phone: string
  socials: SocialLink[]
}

export interface Skill {
  name: string
  category: 'languages' | 'frontend' | 'backend' | 'databases' | 'practices' | 'tools'
  proficiency: number // Percentage (0-100)
}

export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl?: string
  liveUrl?: string
  category: 'web' | 'system' | 'clone'
}

export interface Experience {
  id: string
  role: string
  company: string
  location: string
  period: string
  description: string[]
  isCurrent: boolean
}

export interface Education {
  id: string
  degree: string
  school: string
  location: string
  period: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  location: string
  period: string
}

export const profileData: Profile = {
  name: 'Shanu P',
  title: 'Software Developer | Full Stack Developer',
  summary:
    'Junior Full Stack Developer with hands-on experience contributing to enterprise-scale ERP application development using Python, Django, React.js, FastAPI, PostgreSQL, and REST APIs. Experienced in building and enhancing reusable UI components, integrating frontend applications with backend services, debugging complex application workflows, and collaborating within Agile development teams. Proficient in AI-driven agentic software engineering workflows for codebase analysis, solution planning, implementation, debugging, and productivity optimization while following enterprise development standards. Strong foundation in full-stack development, software engineering principles, problem-solving, and building scalable, maintainable web applications.',
  email: 'shanualr20@gmail.com',
  phone: '+919567711612',
  socials: [
    {
      platform: 'email',
      url: 'mailto:shanualr20@gmail.com',
      label: 'shanualr20@gmail.com',
    },
    {
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/shanu-p-636b57303',
      label: 'linkedin.com/in/shanu-p-636b57303',
    },
    {
      platform: 'github',
      url: 'https://github.com/Shanu-sp',
      label: 'github.com/Shanu-sp',
    },
    {
      platform: 'phone',
      url: 'tel:+919567711612',
      label: '+91 95677 11612',
    },
  ],
}

export const skillsData: Skill[] = [
  // Programming Languages
  { name: 'Python', category: 'languages', proficiency: 90 },
  { name: 'JavaScript', category: 'languages', proficiency: 85 },
  { name: 'HTML5', category: 'languages', proficiency: 95 },
  { name: 'CSS3', category: 'languages', proficiency: 90 },
  
  // Frontend Development
  { name: 'React.js', category: 'frontend', proficiency: 88 },
  { name: 'Tailwind CSS', category: 'frontend', proficiency: 90 },
  { name: 'Bootstrap', category: 'frontend', proficiency: 80 },
  { name: 'Responsive Web Design', category: 'frontend', proficiency: 92 },
  { name: 'Component-Based Architecture', category: 'frontend', proficiency: 88 },
  
  // Backend Development
  { name: 'Django', category: 'backend', proficiency: 85 },
  { name: 'Django REST Framework', category: 'backend', proficiency: 85 },
  { name: 'FastAPI', category: 'backend', proficiency: 80 },
  { name: 'REST API Design & Integration', category: 'backend', proficiency: 88 },
  
  // Databases & ORM
  { name: 'PostgreSQL', category: 'databases', proficiency: 82 },
  { name: 'MySQL', category: 'databases', proficiency: 80 },
  { name: 'SQLAlchemy ORM', category: 'databases', proficiency: 80 },
  { name: 'Alembic (Migrations)', category: 'databases', proficiency: 75 },
  
  // Development Practices & AI
  { name: 'Agentic Software Engineering', category: 'practices', proficiency: 90 },
  { name: 'AI-Assisted Debugging', category: 'practices', proficiency: 92 },
  { name: 'Agile & Git Workflow', category: 'practices', proficiency: 85 },
  { name: 'Code Reviews & Optimization', category: 'practices', proficiency: 82 },
  
  // Tools
  { name: 'Git & GitHub', category: 'tools', proficiency: 88 },
  { name: 'Postman', category: 'tools', proficiency: 85 },
  { name: 'VS Code', category: 'tools', proficiency: 90 },
]

export const projectsData: Project[] = [
  {
    id: 'shoestore',
    title: 'E-Commerce Web Application - Shoestore',
    description:
      'A full-stack e-commerce application with secure user authentication, product catalog handling, session-based cart management, and seamless checkout workflows.',
    techStack: ['Python', 'Django', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    githubUrl: 'https://github.com/Shanu-sp',
    category: 'web',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    description:
      'A highly responsive, custom-themed portfolio designed to showcase software projects, technical skill categories, and GitHub repositories.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
    githubUrl: 'https://github.com/Shanu-sp/Portfolio_Main',
    category: 'web',
  },
  {
    id: 'instagram-clone',
    title: 'Instagram UI Clone',
    description:
      'A pixel-focused responsive replica of the Instagram user interface, applying modern layouts, post feeds, and custom CSS Flexbox styling.',
    techStack: ['HTML5', 'CSS3', 'Flexbox'],
    githubUrl: 'https://github.com/Shanu-sp',
    category: 'clone',
  },
  {
    id: 'air-quality',
    title: 'IoT-Based Air Quality Monitoring System',
    description:
      'Real-time environmental monitoring hardware and software system measuring carbon monoxide and air quality index levels using MQ135 and MQ7 sensors, integrated with ThingSpeak IoT platform for visual telemetry.',
    techStack: ['IoT Hardware', 'ThingSpeak IoT Platform', 'Sensor Data Calibration', 'Embedded C'],
    category: 'system',
  },
]

export const experienceData: Experience[] = [
  {
    id: 'bheemverse',
    role: 'Junior Full Stack Developer',
    company: 'Bheemverse Innovation Pvt. Ltd.',
    location: 'Kochi, Kerala',
    period: '06/2026 – Present',
    description: [
      'Contributing to the development and enhancement of AI-powered enterprise ERP solutions across HR, Project Management and Sales modules.',
      'Delivering end-to-end module development using Agentic AI software engineering workflows, from requirement analysis and implementation planning to frontend, backend, integration, testing, and documentation.',
      'Developing and enhancing full-stack features using Python, React.js, FastAPI, PostgreSQL, REST APIs, SQLAlchemy, and Alembic within a modern enterprise architecture.',
      'Building and integrating reusable React components with existing backend services while following component-driven architecture and enterprise coding standards.',
      'Working with FastAPI services, SQLAlchemy ORM models, and REST API integrations to implement application features and support enterprise workflows.',
      'Collaborating in Agile development teams using Git, code reviews, and iterative development practices to deliver scalable and maintainable software solutions.',
      'Performing feature enhancements, bug fixing, end-to-end validation, and performance optimization across enterprise applications.',
    ],
    isCurrent: true,
  },
  {
    id: 'concentrix',
    role: 'Customer Support Executive - AIX',
    company: 'Concentrix',
    location: 'Bengaluru, India',
    period: '03/2024 – 10/2024',
    description: [
      'Handled customer issues using CRM tools, ensuring timely resolution under strict SLA deadlines.',
      'Managed high-volume queries in fast-paced environments, demonstrating strong problem-solving under pressure.',
      'Analyzed user issues and provided structured solutions, improving troubleshooting and analytical thinking.',
      'Collaborated with internal teams to escalate and resolve complex cases efficiently.',
    ],
    isCurrent: false,
  },
]

export const educationData: Education[] = [
  {
    id: 'be',
    degree: 'BE - Electronics and Communication Engineering',
    school: 'Dhanalakshmi Srinivasan College of Engineering - Anna University',
    location: 'Coimbatore, India',
    period: '09/2018 – 07/2022',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education (Plus Two)',
    school: 'GVHSS Alanallur',
    location: 'Alanallur, Kerala',
    period: '06/2016 – 05/2018',
  },
  {
    id: 'sslc',
    degree: 'SSLC',
    school: 'GVHSS Alanallur',
    location: 'Alanallur, Kerala',
    period: '06/2015 – 04/2016',
  },
]

export const certificationsData: Certification[] = [
  {
    id: 'python-fullstack',
    name: 'Advanced Python Fullstack Development',
    issuer: 'IPCS Global',
    location: 'Perinthalmanna, Kerala',
    period: '2024 – 2025',
  },
  {
    id: 'automation',
    name: 'Automation System Engineering',
    issuer: 'IPCS Global',
    location: 'Perinthalmanna, Kerala',
    period: '2023 – 2024',
  },
]

export interface CVData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
    photo?: string;
  };
  education: Array<{
    id: string;
    school: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    grade?: string;
    details?: string;
  }>;
  experience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    currentlyWorking?: boolean;
    description: string;
  }>;
  skills: Array<{
    id: string;
    category: string;
    items: string[];
  }>;
  projects?: Array<{
    id: string;
    name: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
  references?: Array<{
    id: string;
    name: string;
    position: string;
    company: string;
    contact: string;
  }>;
  languages?: string[];
}

const techMockData: CVData = {
  personalInfo: {
    fullName: "Sarah Anderson",
    email: "sarah.anderson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    summary: "Full-stack software engineer with 6+ years of experience building scalable web applications. Passionate about clean code, performance optimization, and mentoring junior developers.",
    photo: '/profile.jpeg',
  },
  education: [
    {
      id: "edu-1",
      school: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2016",
      endDate: "2020",
      grade: "GPA: 3.8/4.0",
      details: "Relevant Coursework: Data Structures, Algorithms, Machine Learning, Distributed Systems",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Tech Solutions Inc.",
      position: "Senior Software Engineer",
      startDate: "2022",
      endDate: "Present",
      currentlyWorking: true,
      description: "Led architecture redesign of legacy monolith to microservices, improving performance by 45%. Mentored 3 junior developers and established code review best practices.",
    },
    {
      id: "exp-2",
      company: "Digital Innovations",
      position: "Full Stack Developer",
      startDate: "2020",
      endDate: "2022",
      description: "Developed and deployed 15+ production React/Node.js applications. Implemented CI/CD pipelines reducing deployment time by 60%. Built reusable component library used across 5 teams.",
    },
  ],
  skills: [
    {
      id: "skill-1",
      category: "Languages",
      items: ["JavaScript/TypeScript", "Python", "Java", "SQL", "HTML/CSS"],
    },
    {
      id: "skill-2",
      category: "Frontend",
      items: ["React", "Next.js", "Vue.js", "TailwindCSS", "Redux", "GraphQL"],
    },
    {
      id: "skill-3",
      category: "Backend",
      items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Docker", "AWS"],
    },
    {
      id: "skill-4",
      category: "Tools & Methods",
      items: ["Git", "Webpack", "Jest", "Agile/Scrum", "REST APIs"],
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Real-time Collaboration Platform",
      description: "Built a collaborative document editor supporting real-time updates for 1000+ concurrent users",
      technologies: ["Next.js", "WebSockets", "PostgreSQL", "Docker"],
      link: "github.com/sarah/collab-platform",
    },
    {
      id: "proj-2",
      name: "AI-Powered Analytics Dashboard",
      description: "Developed dashboard with ML predictions reaching 95% accuracy",
      technologies: ["React", "Python", "TensorFlow", "AWS"],
      link: "github.com/sarah/analytics-ai",
    },
  ],
  languages: ["English (Native)", "Spanish (Conversational)"]
};

const creativeMockData: CVData = {
  personalInfo: {
    fullName: "Marcus Chen",
    email: "marcus.chen@email.com",
    phone: "+1 (555) 234-5678",
    location: "Los Angeles, CA",
    summary: "Creative director and product designer with 8+ years creating award-winning digital experiences. Specialized in user-centered design thinking and building design systems that scale.",
    photo: '/profile.jpeg',
  },
  education: [
    {
      id: "edu-1",
      school: "Rhode Island School of Design",
      degree: "Bachelor of Fine Arts",
      field: "Graphic Design",
      startDate: "2014",
      endDate: "2018",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Creative Studio Co.",
      position: "Creative Director",
      startDate: "2021",
      endDate: "Present",
      currentlyWorking: true,
      description: "Led design for 25+ client campaigns. Built in-house design system used by 50+ designers. Increased team efficiency by 40% through process optimization.",
    },
    {
      id: "exp-2",
      company: "Design Forge",
      position: "Senior Product Designer",
      startDate: "2018",
      endDate: "2021",
      description: "Designed mobile app interface adopted by 500K+ users. Conducted user research and usability testing. Created design guidelines for cross-platform consistency.",
    },
  ],
  skills: [
    {
      id: "skill-1",
      category: "Design Tools",
      items: ["Figma", "Adobe Creative Suite", "Sketch", "Protopie"],
    },
    {
      id: "skill-2",
      category: "Skills",
      items: ["UI/UX Design", "Design Systems", "Branding", "Prototyping", "User Research"],
    },
    {
      id: "skill-3",
      category: "Soft Skills",
      items: ["Creative Direction", "Team Leadership", "Client Communication", "Problem-Solving"],
    },
  ],
  languages: ["English (Native)", "French (Fluent)"]
};

const healthcareMockData: CVData = {
  personalInfo: {
    fullName: "Dr. Jennifer Williams",
    email: "jennifer.williams@email.com",
    phone: "+1 (555) 345-6789",
    location: "Boston, MA",
    summary: "Board-certified physician with 12+ years of clinical experience. Specialized in internal medicine and patient care management. Published 8 peer-reviewed articles on preventive healthcare.",
    photo: '/profile.jpeg',
  },
  education: [
    {
      id: "edu-1",
      school: "Harvard Medical School",
      degree: "Doctor of Medicine",
      field: "Medicine",
      startDate: "2008",
      endDate: "2012",
    },
    {
      id: "edu-2",
      school: "Johns Hopkins University",
      degree: "Bachelor of Science",
      field: "Biology",
      startDate: "2004",
      endDate: "2008",
      grade: "GPA: 3.9/4.0",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Massachusetts General Hospital",
      position: "Senior Physician, Internal Medicine",
      startDate: "2018",
      endDate: "Present",
      currentlyWorking: true,
      description: "Manage patient care for 250+ patients. Implemented new screening protocols reducing readmission rates by 35%. Lead quarterly clinical training sessions.",
    },
    {
      id: "exp-2",
      company: "Boston Medical Center",
      position: "Physician, Internal Medicine",
      startDate: "2015",
      endDate: "2018",
      description: "Provided direct patient care across emergency and general medicine departments. Supervised 4 medical residents. Achieved 95% patient satisfaction rating.",
    },
  ],
  skills: [
    {
      id: "skill-1",
      category: "Certifications",
      items: ["Board Certified Internal Medicine", "Advanced Cardiac Life Support", "BLS Certification"],
    },
    {
      id: "skill-2",
      category: "Clinical Skills",
      items: ["Patient Diagnosis", "Treatment Planning", "Clinical Research", "Patient Communication"],
    },
  ],
  languages: ["English (Native)"]
};

const minimalMockData: CVData = {
  personalInfo: {
    fullName: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 456-7890",
    location: "New York, NY",
    summary: "Results-driven professional with 10+ years of experience in business operations and strategic planning.",
    photo: '/profile.jpeg',
  },
  education: [
    {
      id: "edu-1",
      school: "Stanford University",
      degree: "MBA",
      field: "Business Administration",
      startDate: "2016",
      endDate: "2018",
    },
    {
      id: "edu-2",
      school: "University of Michigan",
      degree: "Bachelor of Science",
      field: "Business",
      startDate: "2012",
      endDate: "2016",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Global Corp",
      position: "Director of Operations",
      startDate: "2020",
      endDate: "Present",
      currentlyWorking: true,
      description: "Direct operations for $500M business unit. Implemented cost reduction initiatives saving $2M annually.",
    },
    {
      id: "exp-2",
      company: "Business Partners LLC",
      position: "Senior Consultant",
      startDate: "2018",
      endDate: "2020",
      description: "Consulted for Fortune 500 companies on operational efficiency and process improvement.",
    },
  ],
  skills: [
    {
      id: "skill-1",
      category: "Core Competencies",
      items: ["Strategic Planning", "Operations Management", "P&L Management", "Team Leadership", "Process Improvement"],
    },
  ],
  languages: ["English", "Mandarin (Basic)"]
};

export const mockDataVariations: Record<string, CVData> = {
  tech: techMockData,
  creative: creativeMockData,
  healthcare: healthcareMockData,
  general: minimalMockData,
  professional: minimalMockData,
  education: minimalMockData,
  industry: techMockData,
  minimal: minimalMockData,
  modern: techMockData,
};

export function getMockDataForCategory(category: string): CVData {
  return mockDataVariations[category.toLowerCase()] || mockDataVariations.general;
}

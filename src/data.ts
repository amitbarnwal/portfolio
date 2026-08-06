export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  { title: 'Languages', skills: ['Python', 'JavaScript', 'Java (Spring Boot)', 'Golang', 'PHP', 'SQL'] },
  { title: 'AI / ML', skills: ['Agentic AI', 'LLMs', 'NLP', 'RAG', 'LangChain', 'Pandas', 'PySpark', 'Airflow', 'TensorFlow'] },
  { title: 'Frameworks', skills: ['Django', 'Flask', 'FastAPI', 'React.js'] },
  { title: 'Cloud & DevOps', skills: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'GitHub Actions'] },
  { title: 'Databases', skills: ['MySQL', 'PostgreSQL', 'Redis', 'NoSQL', 'Elasticsearch'] },
  { title: 'Tools & Architecture', skills: ['Git', 'Jira', 'Celery', 'RESTful APIs', 'GraphQL', 'Microservices'] },
];

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Subject Matter Expert 4',
    company: 'Globant LLC (Suntory Global Spirits)',
    period: 'Apr 2025 — July 2026',
    location: 'New Delhi, India',
    highlights: [
      'Built an LLM-based Intake Idea Agent automating requirement understanding and workflow initiation, cutting manual triage time.',
      'Created OpenAI MCP tools integrated with Power BI for natural language-driven data insights.',
      'Designed scalable AI/ML APIs and microservices deployed via Azure Functions, AWS Lambda, Docker, and Kubernetes.',
      'Implemented NLP solutions — chatbots, summarization, content generation — across business units.',
    ],
    tags: ['Agentic AI', 'LLMs', 'MCP', 'Azure', 'AWS', 'Kubernetes'],
  },
  {
    role: 'Tech Lead',
    company: 'MESKY',
    period: 'Jan 2023 — Jan 2025',
    location: 'Gurugram, India',
    highlights: [
      'Collaborated with CXOs on Dairy Commerce 2.0, integrating state-of-the-art food and dairy e-commerce technology.',
      'Developed a RAG-based chatbot for product and order inquiries using embeddings and vector search.',
      'Owned full project lifecycle delivery and drove self-managed DevOps practices.',
      'Led the MESKY e-commerce platform rebuild on React.js.',
    ],
    tags: ['Python', 'Django', 'React.js', 'Elasticsearch', 'AWS'],
  },
  {
    role: 'Engineering Manager (formerly Tech Lead, Sr. SDE, SDE)',
    company: 'MakeMyTrip & Goibibo',
    period: 'Oct 2012 — Oct 2022',
    location: 'Gurugram, India',
    highlights: [
      'Managed milestone planning, execution, and release of engineering initiatives; established KPIs and scaled agile practices.',
      'Built SANDESH, a vendor communication system on a service-oriented microservices architecture.',
      'Led web application development on Python/Django and data modelling across MySQL, Redis, and NoSQL, backed by full CI/CD integration.',
      'Developed a TensorFlow recommendation prototype learning user and hotel embeddings from booking interactions.',
    ],
    tags: ['Python', 'Django', 'TensorFlow', 'MySQL', 'Redis'],
  },
  {
    role: 'Tech Lead',
    company: 'Foodmandi.com',
    period: 'Oct 2011 — Oct 2012',
    location: 'Gurgaon, India',
    highlights: [
      "Led technical development of one of India's first e-commerce platforms for online grocery.",
      'Architected the full e-commerce solution on PHP (Magento).',
    ],
    tags: ['PHP', 'Magento'],
  },
  {
    role: 'Software Engineer',
    company: 'ibibo Web & Web Reach Technologies',
    period: '2010 — 2011',
    location: 'Gurgaon / New Delhi, India',
    highlights: [
      'Developed e-commerce projects at ibibo Web and multiple Magento websites at Web Reach Technologies.',
      'Gained expertise in Magento, Joomla, WordPress, PHP, and full project management lifecycle.',
    ],
    tags: ['PHP', 'Magento', 'WordPress'],
  },
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: 'LLM Intake Idea Agent',
    description:
      'An LLM-based agent at Globant that automates requirement understanding and workflow initiation, paired with OpenAI MCP tools integrated into Power BI for natural language data insights.',
    tags: ['LLMs', 'MCP', 'Power BI', 'Agentic AI'],
  },
  {
    title: 'RAG-Based Support Chatbot',
    description:
      'A retrieval-augmented chatbot at MESKY for product and order inquiries, using embeddings and vector search to improve self-service and cut support overhead.',
    tags: ['RAG', 'LangChain', 'Vector Search'],
  },
  {
    title: 'TensorFlow Hotel Recommender',
    description:
      'A recommendation prototype at MakeMyTrip/Goibibo that learns user and hotel embeddings from historical booking interactions to personalize hotel recommendations.',
    tags: ['TensorFlow', 'Embeddings', 'Python'],
  },
];

export interface EducationEntry {
  degree: string;
  school: string;
  period: string;
}

export const education: EducationEntry[] = [
  { degree: 'Master of Computer Applications (MCA) — Computer Science', school: 'IGNOU', period: '2009 — 2013' },
  { degree: 'MBA-IT — Information Technology', school: 'NIILM School of Business, Mumbai', period: '2008 — 2010' },
  { degree: 'Bachelor of Computer Applications (BCA) — Computer Science', school: 'IGNOU', period: '2003 — 2007' },
];

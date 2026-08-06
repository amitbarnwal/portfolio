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

export interface ProjectDetail {
  overview: string;
  businessProblem: string;
  solution: string;
  exampleQuestions: string[];
  architecture: string[];
  techStack: { category: string; items: string[] }[];
  responsibilities: string[];
  aiWorkflow: string[];
  challenges: string[];
  outcomes: string[];
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  detail?: ProjectDetail;
}

export const projects: Project[] = [
  {
    title: 'AI-Powered Power BI Analytics Assistant',
    description:
      'An enterprise AI assistant at Globant that lets business users query Power BI dashboards in natural language, orchestrating Azure OpenAI and LangChain through MCP to retrieve live data and generate business-friendly insights.',
    tags: ['Azure OpenAI', 'LangChain', 'MCP', 'Power BI'],
    detail: {
      overview:
        'Designed and developed an enterprise AI assistant that enables business users to query Power BI dashboards using natural language instead of manually navigating reports or creating DAX queries. The solution combines Large Language Models (LLMs) with enterprise data access to deliver conversational analytics while maintaining security and governance.',
      businessProblem:
        'Business users depended on BI analysts to retrieve sales, finance, and operational insights. Accessing information across multiple Power BI dashboards was time-consuming and required technical knowledge. The objective was to provide a secure AI-powered interface where users could ask business questions in plain English and receive accurate, data-driven responses from Power BI.',
      solution:
        'Built a Python-based AI orchestration layer that integrates Azure OpenAI with Power BI through the Model Context Protocol (MCP). The application interprets user intent, invokes the appropriate enterprise tools, retrieves live business data, and generates business-friendly insights.',
      exampleQuestions: [
        'What were the sales for Europe last month?',
        'Show the top-performing products by revenue.',
        "Compare this quarter's revenue with the previous quarter.",
        'Which regions have declining sales?',
      ],
      architecture: [
        'Business User',
        'React / Web Application',
        'Python FastAPI Backend',
        'LangChain Agent',
        'Azure OpenAI',
        'MCP Tool Layer',
        'Power BI REST APIs',
        'Enterprise Semantic Models',
        'AI Generated Response',
      ],
      techStack: [
        { category: 'Backend', items: ['Python', 'FastAPI'] },
        { category: 'AI & LLM', items: ['Azure OpenAI', 'GPT-4', 'LangChain', 'Prompt Engineering'] },
        {
          category: 'Enterprise Integration',
          items: ['Model Context Protocol (MCP)', 'Power BI REST API', 'Microsoft Entra ID (Azure AD)'],
        },
        {
          category: 'Cloud & DevOps',
          items: ['Microsoft Azure', 'Docker', 'Azure App Service / Container Apps', 'Azure Key Vault', 'Application Insights'],
        },
        { category: 'Data & Monitoring', items: ['Power BI Semantic Models', 'Logging & Monitoring', 'Audit Trail'] },
      ],
      responsibilities: [
        'Designed the overall solution architecture',
        'Developed Python FastAPI backend services',
        'Integrated Azure OpenAI with enterprise workflows',
        'Implemented LangChain-based AI orchestration',
        'Connected enterprise tools using MCP',
        'Built secure Power BI integration',
        'Optimized prompts and tool selection',
        'Implemented logging, monitoring, and error handling',
        'Collaborated with business stakeholders to refine AI use cases',
      ],
      aiWorkflow: [
        'User Question',
        'Intent Understanding',
        'Tool Selection',
        'Power BI Query Execution',
        'Business Data Retrieval',
        'LLM Summary Generation',
        'Natural Language Response',
      ],
      challenges: [
        'Reduced dependency on BI analysts for routine reporting',
        'Enabled business users to access insights through natural language',
        'Prevented hallucinations by retrieving live enterprise data instead of relying solely on model knowledge',
        'Preserved enterprise authentication and authorization',
        'Improved usability for non-technical stakeholders',
      ],
      outcomes: [
        'Faster access to business insights',
        'Improved decision-making through conversational analytics',
        'Reduced manual reporting effort',
        'Secure integration with enterprise BI systems',
        'Reusable architecture for additional enterprise tools',
      ],
      skills: [
        'Generative AI',
        'Enterprise AI Solutions',
        'LLM Integration',
        'LangChain',
        'Model Context Protocol (MCP)',
        'Python',
        'FastAPI',
        'Azure OpenAI',
        'Prompt Engineering',
        'Power BI Integration',
        'API Development',
        'Enterprise Architecture',
        'AI Workflow Orchestration',
      ],
    },
  },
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

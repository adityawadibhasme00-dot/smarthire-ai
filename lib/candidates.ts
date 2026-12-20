export interface Candidate {
  id: string;
  name: string;
  title: string;
  location: string;
  yearsExperience: number;
  skills: string[];
  education: string;
  summary: string;
  project: string;
}

export interface JobPreset {
  id: string;
  title: string;
  requiredSkills: string[];
  requiredYears: number;
  description: string;
}

export const JOB_PRESETS: JobPreset[] = [
  {
    id: 'frontend',
    title: 'Senior Frontend Engineer',
    requiredSkills: ['React', 'TypeScript', 'Next.js', 'Testing', 'REST APIs'],
    requiredYears: 4,
    description:
      'We are hiring a Senior Frontend Engineer to build fast, accessible product interfaces with React, TypeScript and Next.js. You will own rendering performance, component architecture and design-system quality. Strong testing practices with REST APIs integration are essential. Experience with accessibility, Core Web Vitals and collaborative product teams is a plus.'
  },
  {
    id: 'backend',
    title: 'Backend Engineer',
    requiredSkills: ['Node.js', 'PostgreSQL', 'Redis', 'REST APIs', 'System Design', 'Docker'],
    requiredYears: 4,
    description:
      'We need a Backend Engineer who can design reliable services with Node.js, PostgreSQL and Redis. You will build REST APIs, own system design decisions for high-traffic endpoints, and ship Dockerized services with observability. Caching, queues and data modeling experience matter most.'
  },
  {
    id: 'ml',
    title: 'Machine Learning Engineer',
    requiredSkills: ['Machine Learning', 'Python', 'NLP', 'TensorFlow', 'Pandas'],
    requiredYears: 3,
    description:
      'Our Machine Learning team is hiring an engineer who builds NLP systems in Python. You will train and evaluate models with TensorFlow and scikit-learn, process data with Pandas, and ship inference services. Semantic search, embeddings and model evaluation experience are highly valued.'
  }
];

export const SEED_CANDIDATES: Candidate[] = [
  {
    id: 'aarav-mehta',
    name: 'Aarav Mehta',
    title: 'Senior Frontend Engineer',
    location: 'Bengaluru, IN',
    yearsExperience: 6,
    skills: ['React', 'TypeScript', 'Next.js', 'Testing', 'REST APIs', 'JavaScript', 'Performance'],
    education: 'B.Tech CSE, IIT Bombay',
    summary:
      'Frontend specialist with six years building React and Next.js products. Obsessed with rendering performance, accessibility and design systems. Ships TypeScript-heavy interfaces backed by testing libraries and manifests 98+ Lighthouse scores.',
    project: 'Led rebuild of a fintech dashboard cutting LCP from 4.1s to 1.2s'
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    title: 'Full-Stack Engineer',
    location: 'Pune, IN',
    yearsExperience: 5,
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'REST APIs', 'Docker'],
    education: 'B.E. Computer Engineering, COEP Pune',
    summary:
      'Full-stack engineer working across React frontends and Node.js services on PostgreSQL. Comfortable owning features end to end, from REST API design to deployment on AWS with Docker.',
    project: 'Built multi-tenant SaaS billing service handling 40k requests/day'
  },
  {
    id: 'rohan-iyer',
    name: 'Rohan Iyer',
    title: 'Data Scientist',
    location: 'Hyderabad, IN',
    yearsExperience: 4,
    skills: ['Python', 'Machine Learning', 'Pandas', 'SQL', 'scikit-learn', 'NLP'],
    education: 'M.S. Data Science, IIIT Hyderabad',
    summary:
      'Data scientist focused on NLP and applied machine learning. Builds semantic search and text classification pipelines in Python with Pandas and scikit-learn, evaluates models rigorously before production.',
    project: 'Semantic candidate-search prototype with 0.91 recall@10 on held-out queries'
  },
  {
    id: 'sneha-kulkarni',
    name: 'Sneha Kulkarni',
    title: 'Backend Engineer (Python)',
    location: 'Pune, IN',
    yearsExperience: 5,
    skills: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'Redis', 'Docker', 'REST APIs'],
    education: 'B.Tech IT, VIT Pune',
    summary:
      'Backend engineer specializing in Python services with FastAPI and Django on PostgreSQL and Redis. Designs cached, queue-backed REST APIs and deploys with Docker.',
    project: 'Rebuilt order pipeline with Redis queues cutting p95 latency by 55%'
  },
  {
    id: 'vikram-singh',
    name: 'Vikram Singh',
    title: 'DevOps Engineer',
    location: 'Gurugram, IN',
    yearsExperience: 7,
    skills: ['AWS', 'Kubernetes', 'Docker', 'CI/CD', 'Terraform', 'System Design'],
    education: 'B.Tech ECE, NIT Trichy',
    summary:
      'DevOps and platform engineer with seven years on AWS, Kubernetes and CI/CD. Owns infrastructure as code, observability and deployment automation for high-availability services.',
    project: 'Migrated 30 services to Kubernetes reducing deploy time from hours to minutes'
  },
  {
    id: 'ananya-rao',
    name: 'Ananya Rao',
    title: 'Machine Learning Engineer',
    location: 'Bengaluru, IN',
    yearsExperience: 4,
    skills: ['Python', 'NLP', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Pandas'],
    education: 'M.Tech AI, IISc Bengaluru',
    summary:
      'ML engineer building NLP products — embeddings, semantic matching and ranking. Trains models in TensorFlow and PyTorch, wrangles data with Pandas, and cares about honest evaluation.',
    project: 'Shipped resume-matching ranker improving shortlist precision by 31%'
  },
  {
    id: 'kabir-malhotra',
    name: 'Kabir Malhotra',
    title: 'Frontend Developer',
    location: 'Delhi, IN',
    yearsExperience: 3,
    skills: ['React', 'JavaScript', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    education: 'B.Tech CSE, DTU Delhi',
    summary:
      'Frontend developer with strong React and TypeScript fundamentals, moving into Next.js. Builds polished marketing and product surfaces; still growing API integration and testing depth.',
    project: 'Built component library used by three product teams'
  },
  {
    id: 'meera-joshi',
    name: 'Meera Joshi',
    title: 'Data Analyst',
    location: 'Mumbai, IN',
    yearsExperience: 3,
    skills: ['SQL', 'Pandas', 'Python', 'Tableau', 'Statistics'],
    education: 'B.Sc Statistics, University of Mumbai',
    summary:
      'Data analyst turning messy operational data into decisions with SQL and Pandas. Strong statistics background; lighter on production ML and backend systems.',
    project: 'Automated weekly KPI reporting saving 12 analyst-hours per week'
  },
  {
    id: 'arjun-nair',
    name: 'Arjun Nair',
    title: 'Backend Engineer',
    location: 'Kochi, IN',
    yearsExperience: 6,
    skills: ['Node.js', 'PostgreSQL', 'Redis', 'System Design', 'REST APIs', 'Docker', 'Kafka'],
    education: 'B.Tech CSE, NIT Calicut',
    summary:
      'Backend engineer with six years designing Node.js services on PostgreSQL and Redis. Deep system design experience with caching layers, queues and high-throughput REST APIs.',
    project: 'Designed rate-limited API gateway serving 12M requests/day'
  },
  {
    id: 'ishita-kapoor',
    name: 'Ishita Kapoor',
    title: 'Product Designer',
    location: 'Bengaluru, IN',
    yearsExperience: 4,
    skills: ['Figma', 'UI/UX', 'Prototyping', 'Design Systems'],
    education: 'B.Des, NID Ahmedabad',
    summary:
      'Product designer crafting research-driven interfaces and design systems in Figma. Excellent visual craft; engineering experience is limited to handoff and front-end literacy.',
    project: 'Redesigned onboarding lifting activation by 24%'
  },
  {
    id: 'rahul-verma',
    name: 'Rahul Verma',
    title: 'Junior Developer',
    location: 'Jaipur, IN',
    yearsExperience: 1.5,
    skills: ['JavaScript', 'React', 'HTML', 'CSS'],
    education: 'BCA, University of Rajasthan',
    summary:
      'Junior developer with solid JavaScript and React basics from internships and freelance projects. Eager learner building toward TypeScript, testing and backend skills.',
    project: 'Built e-commerce storefront clone with cart and checkout flow'
  },
  {
    id: 'divya-reddy',
    name: 'Divya Reddy',
    title: 'AI/ML Lead',
    location: 'Hyderabad, IN',
    yearsExperience: 8,
    skills: ['Machine Learning', 'Python', 'NLP', 'TensorFlow', 'PyTorch', 'MLOps', 'System Design'],
    education: 'Ph.D. NLP, IIIT Hyderabad',
    summary:
      'AI/ML lead with eight years across NLP research and production ML. Has led teams shipping semantic ranking and recommendation systems in Python/TensorFlow with disciplined evaluation.',
    project: 'Led search-ranking platform serving 5M queries/day at 40ms p95'
  },
  {
    id: 'aditya-wadibhasme',
    name: 'Aditya Wadibhasme',
    title: 'Frontend Developer',
    location: 'Pune, IN',
    yearsExperience: 2,
    skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Node.js', 'REST APIs'],
    education: 'B.Tech CSE, PVGCOET Pune',
    summary:
      'Frontend developer building hackathon-grade products with React, TypeScript and Tailwind. Comfortable wiring REST APIs into sharp, data-dense interfaces; growing testing and performance depth.',
    project: 'Built CityMind AI smart-city dashboard and ArenalQ FIFA operations platform'
  },
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    title: 'Senior Backend Engineer',
    location: 'Remote (Singapore)',
    yearsExperience: 6,
    skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'GraphQL', 'AWS', 'System Design', 'Testing'],
    education: 'B.S. Computer Science, NUS',
    summary:
      'Senior backend engineer designing TypeScript services on PostgreSQL with GraphQL and REST APIs. Strong system design and testing discipline; deploys on AWS with Docker.',
    project: 'Re-platformed payments API to event-driven Node.js cutting failures 80%'
  }
];

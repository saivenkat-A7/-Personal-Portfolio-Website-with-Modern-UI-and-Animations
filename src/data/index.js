// ── Projects Data ──
export const projects = [
  {
    id: 1,
    num: '01',
    title: 'BookNest — Full-Stack Web App',
    description:
      'A MERN stack application for managing and browsing books. Features user authentication with JWT, full CRUD operations, and a responsive UI.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    github: 'https://github.com/saivenkat-A7',
    demo: 'https://booknest-8-60yz.onrender.com/',
  },
  {
    id: 2,
    num: '02',
    title: 'Multi-Tenant SaaS Platform',
    description:
      'Production-ready SaaS with full tenant isolation and RBAC supporting 3 user roles. Dockerized services for consistent, cross-environment deployments.',
    stack: ['Node.js', 'React.js', 'PostgreSQL', 'Docker', 'RBAC'],
    github: 'https://github.com/saivenkat-A7/Multi-Tenant-SaaS-Platform',
    demo: null,
  },
  {
    id: 3,
    num: '03',
    title: 'Payment Gateway Integration',
    description:
      'End-to-end payment flow with order creation, processing, and cryptographic signature verification. Handled 100+ test transactions with improved failure recovery.',
    stack: ['Node.js', 'Express.js', 'REST API', 'Razorpay'],
    github: 'https://github.com/saivenkat-A7/Payment-Gateway',
    demo: null,
  },
  {
    id: 4,
    num: '04',
    title: 'Authentication Microservice',
    description:
      'Secure auth microservice using RSA encryption and TOTP-based two-factor authentication. Containerized with Docker for isolated, scalable deployment.',
    stack: ['Node.js', 'Docker', 'RSA', 'TOTP', '2FA'],
    github: 'https://github.com/saivenkat-A7/auth-microservice',
    demo: null,
  },
  {
    id: 5,
    num: '05',
    title: 'Twitter Sentiment Analysis API',
    description:
      'Sentiment analysis API using fine-tuned BERT for tweet classification. Exposes REST endpoints for real-time sentiment prediction and NLP inference.',
    stack: ['Python', 'BERT', 'NLP', 'REST API', 'scikit-learn'],
    github: 'https://github.com/saivenkat-A7/Twitter-Sentiment-Analysis-API-with-BERT-Fine-Tuning',
    demo: null,
  },
  {
    id: 6,
    num: '06',
    title: 'Portfolio Website',
    description:
      'Personal developer portfolio built with React + Vite, Framer Motion animations, parallax effects, and deployed via Netlify CI/CD.',
    stack: ['React', 'Vite', 'Framer Motion', 'Netlify'],
    github: 'https://github.com/saivenkat-A7/protfolio',
    demo: 'https://my-protfolio-venkat-a7.netlify.app/',
  },
]

// ── Skills Data ──
export const skills = [
  {
    icon: '⚛️',
    title: 'Full-Stack Web Development',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Auth'],
  },
  {
    icon: '💻',
    title: 'Programming Languages',
    tags: ['JavaScript', 'Python', 'Java', 'C'],
  },
  {
    icon: '🗄️',
    title: 'Database Management',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'Schema Design', 'Query Optimization'],
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    tags: ['AWS EC2', 'AWS S3', 'AWS IAM', 'Docker', 'CI/CD', 'Render'],
  },
  {
    icon: '🤖',
    title: 'Machine Learning',
    tags: ['BERT Fine-tuning', 'Supervised ML', 'NLP', 'scikit-learn', 'Data Preprocessing'],
  },
  {
    icon: '🛠️',
    title: 'Tools & Fundamentals',
    tags: ['Git & GitHub', 'DSA', 'DBMS', 'OS', 'SDLC', 'VS Code'],
  },
]

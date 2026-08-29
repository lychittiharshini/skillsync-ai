export interface TargetRolePreset {
  id: string;
  title: string;
  category: string;
  defaultLevel: string;
  iconName: string;
  description: string;
  coreExpectations: string[];
}

export const TARGET_ROLE_PRESETS: TargetRolePreset[] = [
  {
    id: 'senior-fullstack',
    title: 'Senior Full-Stack Engineer',
    category: 'Application Engineering',
    defaultLevel: 'Senior (L5)',
    iconName: 'Layers',
    description: 'Builds end-to-end scalable web applications, real-time architectures, distributed state, and clean API gateways.',
    coreExpectations: [
      'Production Next.js/React with SSR & micro-frontends',
      'High-throughput backend services (Node/Go/Python)',
      'Database indexing, caching (Redis), schema migrations',
      'CI/CD, observability (OpenTelemetry), and Cloud native deployments'
    ]
  },
  {
    id: 'staff-distributed-systems',
    title: 'Staff Backend & Distributed Systems',
    category: 'Infrastructure & Core Systems',
    defaultLevel: 'Staff / Lead (L6)',
    iconName: 'Server',
    description: 'Designs fault-tolerant, high-concurrency distributed platforms handling millions of QPS with strict SLA/SLOs.',
    coreExpectations: [
      'Consensus algorithms (Raft, Paxos), CAP theorem tradeoffs',
      'Event-driven architecture with Kafka/RabbitMQ and partitioning',
      'Distributed transactions, Saga pattern, idempotent APIs',
      'Capacity planning, cross-region replication, zero-downtime cutovers'
    ]
  },
  {
    id: 'ai-systems-engineer',
    title: 'AI / LLM Systems Engineer',
    category: 'Applied AI & ML',
    defaultLevel: 'Senior (L5)',
    iconName: 'Sparkles',
    description: 'Deploys production GenAI applications, high-performance RAG pipelines, model quantization, and agentic workflows.',
    coreExpectations: [
      'Vector databases (Pinecone, Qdrant, Milvus) & hybrid search',
      'Semantic caching, rate-limiting, token budget optimization',
      'Evaluation frameworks (RAGAS, prompt regression testing)',
      'Model serving (vLLM, Ollama, Triton) and streaming architectures'
    ]
  },
  {
    id: 'cloud-platform-devops',
    title: 'Cloud Platform & SRE Engineer',
    category: 'Platform & Operations',
    defaultLevel: 'Senior (L5)',
    iconName: 'Cloud',
    description: 'Automates cloud infrastructure, Kubernetes clusters, GitOps pipelines, and multi-tenant security.',
    coreExpectations: [
      'Kubernetes orchestration, Helm charts, CRDs, service mesh (Istio)',
      'Infrastructure as Code (Terraform, Pulumi, Terragrunt)',
      'SLO/SLI budgeting, Prometheus, Grafana, Chaos engineering',
      'Zero-trust cloud security, IAM least privilege, secret management'
    ]
  },
  {
    id: 'mobile-architect',
    title: 'Staff Mobile Architect (iOS / Android / RN)',
    category: 'Client Platforms',
    defaultLevel: 'Staff / Lead (L6)',
    iconName: 'Smartphone',
    description: 'Spearheads high-performance native and cross-platform mobile architectures with offline-first synchronization.',
    coreExpectations: [
      'Modern declarative UI (SwiftUI, Jetpack Compose, React Native)',
      'Offline-first sync engines with CRDTs / SQLite persistence',
      'Memory footprint optimization, battery efficiency, frame drops (60/120fps)',
      'Design system governance and multi-module dependency graphs'
    ]
  },
  {
    id: 'security-engineer',
    title: 'Application Security (AppSec) Engineer',
    category: 'Cybersecurity',
    defaultLevel: 'Senior (L5)',
    iconName: 'ShieldCheck',
    description: 'Secures enterprise applications against modern exploit vectors, implements DevSecOps, and conducts threat modeling.',
    coreExpectations: [
      'OWASP Top 10 mitigation, OAuth 2.1 / OIDC / mTLS authorization',
      'SAST/DAST pipeline integration, dependency CVE scanning',
      'Threat modeling (STRIDE), cryptography implementations',
      'Cloud compliance (SOC2, HIPAA, GDPR) automated enforcement'
    ]
  }
];

export interface SampleResume {
  id: string;
  name: string;
  currentRole: string;
  yearsOfExp: string;
  targetRoleId: string;
  label: string;
  text: string;
}

export const SAMPLE_RESUMES: SampleResume[] = [
  {
    id: 'alex-frontend-to-fullstack',
    name: 'Alex Chen',
    currentRole: 'Mid Frontend Engineer',
    yearsOfExp: '3.5 years',
    targetRoleId: 'senior-fullstack',
    label: 'Mid Frontend Dev → Target: Senior Full-Stack',
    text: `Alex Chen
San Francisco, CA | alex.chen.dev@example.com | github.com/alexchen-dev

PROFESSIONAL SUMMARY
Mid-level Frontend Engineer with 3.5 years of experience building modern web applications using React, TypeScript, Redux, and Tailwind CSS. Strong UI/UX background, eager to step into a Senior Full-Stack Engineer role.

EXPERIENCE
Frontend Software Engineer | NovaPay Tech (2022 - Present)
- Developed customer-facing payment dashboard using React 18, TypeScript, and Tailwind CSS.
- Migrated legacy state management from Redux to Zustand, improving render performance by 22%.
- Built reusable UI components used by 6 cross-functional product teams.
- Collaborated with backend engineers to integrate RESTful JSON APIs and GraphQL endpoints.
- Wrote unit and integration tests using Jest and React Testing Library (80% coverage on core flows).

Junior Web Developer | PixelCraft Labs (2021 - 2022)
- Built interactive marketing landing pages and responsive client portals using React and CSS Grid.
- Optimized bundle sizes with Webpack code splitting, reducing first contentful paint by 1.2s.
- Fixed 50+ cross-browser compatibility issues across Safari and mobile browsers.

EDUCATION & SKILLS
B.S. in Computer Science | San Jose State University (2017 - 2021)
Skills: React, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind, Redux Toolkit, Zustand, Vite, REST APIs, Git, Webpack, Basic Node.js, Jest.`
  },
  {
    id: 'sarah-backend-to-staff',
    name: 'Sarah Jenkins',
    currentRole: 'Senior Backend Engineer',
    yearsOfExp: '6 years',
    targetRoleId: 'staff-distributed-systems',
    label: 'Senior Backend Dev → Target: Staff Distributed Systems',
    text: `Sarah Jenkins
Seattle, WA | sarah.j.code@example.com | linkedin.com/in/sarah-jenkins-dev

PROFESSIONAL SUMMARY
Senior Backend Engineer with 6 years of experience building microservices in Go and Python. Proficient in PostgreSQL, Docker, and Redis caching. Looking to transition into a Staff Distributed Systems Engineer position leading large-scale architectural initiatives.

EXPERIENCE
Senior Backend Engineer | CloudScale Inc. (2022 - Present)
- Designed and built microservices in Go handling 15,000 req/sec for order processing.
- Optimized PostgreSQL relational queries, indexing, and connection pools, reducing p99 latency from 450ms to 65ms.
- Built asynchronous job processing system using Redis queues and background worker pools.
- Mentored 4 junior engineers on clean code practices, Go concurrency patterns (goroutines/channels), and API design.

Software Engineer | StreamByte Media (2019 - 2022)
- Built content ingestion pipelines in Python/FastAPI deployed on AWS ECS.
- Implemented JWT-based authentication and rate limiting for public REST APIs.
- Set up monitoring dashboards with Prometheus and Grafana for backend error tracking.

EDUCATION & SKILLS
B.S. in Software Engineering | University of Washington (2015 - 2019)
Skills: Go (Golang), Python, PostgreSQL, MySQL, Redis, Docker, AWS (ECS, S3, RDS), RESTful APIs, Git, Linux, Prometheus, Microservices.`
  },
  {
    id: 'david-analyst-to-ai',
    name: 'David Patel',
    currentRole: 'Data Engineer / Python Developer',
    yearsOfExp: '4 years',
    targetRoleId: 'ai-systems-engineer',
    label: 'Python Data Dev → Target: AI/LLM Systems Engineer',
    text: `David Patel
Austin, TX | david.patel.ai@example.com | github.com/dpatel-ml

PROFESSIONAL SUMMARY
Data Engineer with 4 years of experience building data pipelines with Python, SQL, Spark, and Pandas. Hands-on experience with basic OpenAI API integrations, seeking to transition into an applied AI & LLM Systems Engineer role.

EXPERIENCE
Data Engineer | DataMetrics Corp (2022 - Present)
- Engineered ETL data pipelines processing 2TB daily log data using Apache Spark and Airflow.
- Developed custom internal CLI tools in Python for querying Snowflake data warehouses.
- Created proof-of-concept internal search tool using LangChain and OpenAI embeddings for documentation querying.
- Managed PostgreSQL schemas and wrote analytical SQL queries for business intelligence teams.

Junior Python Developer | FinTech Analytics (2020 - 2022)
- Maintained legacy Flask backend services and cron scripts for financial data scraping.
- Integrated third-party market data feeds using WebSockets and REST APIs.

EDUCATION & SKILLS
B.S. in Computer Information Systems | UT Austin (2016 - 2020)
Skills: Python, SQL, PostgreSQL, Apache Spark, Airflow, Docker, Pandas, NumPy, Basic LangChain, Git, Linux, Snowflake, AWS S3.`
  }
];

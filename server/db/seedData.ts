export interface SeedCareer {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  icon: string;
  skills: {
    id: string;
    name: string;
    slug: string;
    description: string;
    targetScore: number;
  }[];
}

export interface SeedQuestion {
  id: string;
  careerId: string;
  skillId: string;
  questionText: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const CAREER_CATEGORIES = [
  'Software & Web Engineering',
  'Cloud, DevOps & Infrastructure',
  'Data Science, Analytics & Engineering',
  'Artificial Intelligence & Machine Learning',
  'Cybersecurity & Information Security',
  'Mobile, XR & Specialized Systems',
  'Product, Quality & Architecture'
] as const;

export const SEED_CAREERS: SeedCareer[] = [
  // ================= 1. SOFTWARE & WEB ENGINEERING =================
  {
    id: 'career_swe',
    name: 'Software Developer',
    slug: 'software-developer',
    category: 'Software & Web Engineering',
    description: 'Design, build, and optimize high-performance software systems across desktop, backend, and enterprise architectures.',
    icon: 'Code2',
    skills: [
      { id: 'skill_swe_dsa', name: 'Data Structures & Algorithms', slug: 'dsa', description: 'Arrays, Trees, Graphs, Sorting, Dynamic Programming, and Big-O Complexity.', targetScore: 80 },
      { id: 'skill_swe_java', name: 'Java & JVM Internals', slug: 'java', description: 'OOP, Concurrency, Garbage Collection, and Spring framework architecture.', targetScore: 80 },
      { id: 'skill_swe_py', name: 'Python Engineering', slug: 'python', description: 'Data structures, decorators, memory management, and asynchronous I/O.', targetScore: 80 },
      { id: 'skill_swe_design', name: 'System Design & Architecture', slug: 'system-design', description: 'SOLID principles, Design Patterns, Scalability, and Microservices.', targetScore: 80 },
      { id: 'skill_swe_sql', name: 'Databases & SQL Optimization', slug: 'sql', description: 'Indexing, query execution plans, normalization, and ACID guarantees.', targetScore: 80 },
      { id: 'skill_swe_git', name: 'Version Control & Clean Code', slug: 'git-clean-code', description: 'Git workflows, refactoring, code review rigor, and unit testing.', targetScore: 80 },
    ]
  },
  {
    id: 'career_fullstack',
    name: 'Full Stack Engineer',
    slug: 'full-stack-engineer',
    category: 'Software & Web Engineering',
    description: 'Architect and develop cohesive end-to-end client applications, resilient REST/GraphQL APIs, and database persistence layers.',
    icon: 'Layers',
    skills: [
      { id: 'skill_fs_frontend', name: 'Frontend (React / TypeScript)', slug: 'frontend', description: 'Component architecture, state management, hooks, and responsive UX.', targetScore: 80 },
      { id: 'skill_fs_backend', name: 'Backend (Node.js / Express / Nest)', slug: 'backend', description: 'RESTful architecture, asynchronous request handling, and middleware.', targetScore: 80 },
      { id: 'skill_fs_db', name: 'SQL & NoSQL Persistence', slug: 'databases', description: 'PostgreSQL, MongoDB, schema design, migrations, and ORM/query optimization.', targetScore: 80 },
      { id: 'skill_fs_api', name: 'API Design & Integration', slug: 'api-design', description: 'GraphQL, OpenAPI, JWT authentication, and rate limiting.', targetScore: 80 },
      { id: 'skill_fs_devops', name: 'Deployment & CI/CD', slug: 'cicd', description: 'Docker containerization, GitHub Actions, and cloud hosting.', targetScore: 80 },
      { id: 'skill_fs_sec', name: 'Full-Stack Security', slug: 'security', description: 'OWASP Top 10, CORS, XSS, CSRF prevention, and secret management.', targetScore: 80 },
    ]
  },
  {
    id: 'career_frontend',
    name: 'Frontend Engineer',
    slug: 'frontend-engineer',
    category: 'Software & Web Engineering',
    description: 'Create pixel-perfect, accessible, and ultra-responsive browser interfaces with modern JavaScript/TypeScript and CSS architecture.',
    icon: 'Layout',
    skills: [
      { id: 'skill_fe_html_css', name: 'Modern CSS & Responsive Design', slug: 'html-css', description: 'Flexbox, CSS Grid, Tailwind CSS, animations, and semantic HTML5.', targetScore: 80 },
      { id: 'skill_fe_js_ts', name: 'JavaScript & TypeScript Mastery', slug: 'js-ts', description: 'Closures, Event Loop, Promises, generics, and strict type safety.', targetScore: 80 },
      { id: 'skill_fe_react', name: 'React Ecosystem & Next.js', slug: 'react-ecosystem', description: 'Server Components, Hooks, Context, reconciliation, and routing.', targetScore: 80 },
      { id: 'skill_fe_state', name: 'State Management', slug: 'state-management', description: 'Zustand, Redux Toolkit, React Query/TanStack Query, and caching.', targetScore: 80 },
      { id: 'skill_fe_perf', name: 'Web Performance & Core Vitals', slug: 'web-performance', description: 'LCP, FID, CLS, lazy loading, code-splitting, and memoization.', targetScore: 80 },
      { id: 'skill_fe_a11y', name: 'Accessibility (a11y) & Testing', slug: 'accessibility-testing', description: 'WCAG 2.1 AA, ARIA attributes, Jest, and Playwright/Cypress.', targetScore: 80 },
    ]
  },
  {
    id: 'career_backend',
    name: 'Backend Engineer',
    slug: 'backend-engineer',
    category: 'Software & Web Engineering',
    description: 'Engineer high-throughput server backends, database layers, message streaming systems, and fault-tolerant distributed services.',
    icon: 'Server',
    skills: [
      { id: 'skill_be_lang', name: 'Server Languages (Go / Java / Python / Node)', slug: 'server-languages', description: 'Concurrency models, goroutines, async runtimes, and thread pools.', targetScore: 80 },
      { id: 'skill_be_dist', name: 'Distributed Systems & Microservices', slug: 'distributed-systems', description: 'CAP theorem, service discovery, circuit breakers, and load balancing.', targetScore: 80 },
      { id: 'skill_be_db', name: 'High-Performance Relational Databases', slug: 'relational-db', description: 'Indexing strategies, query planners, connection pooling, and replication.', targetScore: 80 },
      { id: 'skill_be_msg', name: 'Message Brokers & Queues', slug: 'message-brokers', description: 'Kafka, RabbitMQ, Redis Pub/Sub, and event-driven architecture.', targetScore: 80 },
      { id: 'skill_be_auth', name: 'Authentication & Security', slug: 'auth-security', description: 'OAuth2, OpenID Connect, JWT, TLS termination, and RBAC.', targetScore: 80 },
      { id: 'skill_be_cache', name: 'Caching & Memory Stores', slug: 'caching', description: 'Redis, Memcached, cache eviction policies, and cache-aside patterns.', targetScore: 80 },
    ]
  },
  {
    id: 'career_systems',
    name: 'Systems & Low-Level Programmer',
    slug: 'systems-programmer',
    category: 'Software & Web Engineering',
    description: 'Develop low-latency native software, operating system components, compilers, and device drivers using C, C++, and Rust.',
    icon: 'Cpu',
    skills: [
      { id: 'skill_sys_cpp_rust', name: 'C / C++ / Rust Programming', slug: 'cpp-rust', description: 'RAII, borrow checker, pointers, templates, and ownership semantics.', targetScore: 80 },
      { id: 'skill_sys_mem', name: 'Memory Management & Allocators', slug: 'memory-management', description: 'Stack vs Heap, arena allocators, virtual memory, and cache lines.', targetScore: 80 },
      { id: 'skill_sys_os', name: 'OS Concepts & POSIX APIs', slug: 'os-concepts', description: 'Processes, threads, IPC, system calls, signals, and file descriptors.', targetScore: 80 },
      { id: 'skill_sys_conc', name: 'Multithreading & Lock-Free Concurrency', slug: 'concurrency', description: 'Atomics, mutexes, memory barriers, and lock-free queues.', targetScore: 80 },
      { id: 'skill_sys_asm', name: 'Computer Architecture & Assembly', slug: 'architecture', description: 'x86/ARM registers, pipelining, cache coherency, and SIMD/AVX.', targetScore: 80 },
      { id: 'skill_sys_perf', name: 'Profiling & Performance Optimization', slug: 'profiling', description: 'Valgrind, perf, gdb, memory leaks, and CPU branch prediction.', targetScore: 80 },
    ]
  },
  {
    id: 'career_embedded',
    name: 'Embedded Systems Engineer',
    slug: 'embedded-systems-engineer',
    category: 'Software & Web Engineering',
    description: 'Program microcontrollers, real-time operating systems (RTOS), and hardware interfaces for robotics and connected devices.',
    icon: 'Radio',
    skills: [
      { id: 'skill_emb_c', name: 'Embedded C & Modern Microcontroller C++', slug: 'embedded-c', description: 'Register manipulation, bitwise operations, and memory-constrained code.', targetScore: 80 },
      { id: 'skill_emb_rtos', name: 'Real-Time Operating Systems (FreeRTOS / Zephyr)', slug: 'rtos', description: 'Task scheduling, mutexes, semaphores, and interrupt handling.', targetScore: 80 },
      { id: 'skill_emb_proto', name: 'Hardware Protocols (I2C, SPI, UART, CAN)', slug: 'hardware-protocols', description: 'Timing diagrams, bus arbitration, baud rates, and checksums.', targetScore: 80 },
      { id: 'skill_emb_arch', name: 'ARM Cortex & RISC-V Architecture', slug: 'arm-riscv', description: 'Interrupt vector tables, NVIC, DMA controllers, and power modes.', targetScore: 80 },
      { id: 'skill_emb_debug', name: 'Hardware Debugging & Oscilloscopes', slug: 'hardware-debug', description: 'JTAG, SWD, logic analyzers, and circuit schematics.', targetScore: 80 },
      { id: 'skill_emb_boot', name: 'Bootloaders & Firmware Updates (OTA)', slug: 'firmware-bootloader', description: 'Flash memory partitions, cryptographic verification, and fail-safe recovery.', targetScore: 80 },
    ]
  },
  {
    id: 'career_api',
    name: 'API Platform & Microservices Engineer',
    slug: 'api-platform-engineer',
    category: 'Software & Web Engineering',
    description: 'Design standardized enterprise API gateways, gRPC microservices, schema registries, and developer platform ecosystems.',
    icon: 'Network',
    skills: [
      { id: 'skill_api_grpc', name: 'gRPC & Protocol Buffers', slug: 'grpc-protobuf', description: 'Streaming RPCs, protobuf schema definitions, and binary serialization.', targetScore: 80 },
      { id: 'skill_api_gw', name: 'API Gateways & Service Mesh', slug: 'gateways-mesh', description: 'Kong, Envoy, Istio, rate-limiting, and distributed routing.', targetScore: 80 },
      { id: 'skill_api_rest_gql', name: 'REST & GraphQL Architecture', slug: 'rest-graphql', description: 'Idempotency, status codes, Federation, and DataLoader resolvers.', targetScore: 80 },
      { id: 'skill_api_gov', name: 'API Governance & Versioning', slug: 'governance', description: 'OpenAPI/Swagger specs, breaking change detection, and deprecation cycles.', targetScore: 80 },
      { id: 'skill_api_sec', name: 'API Security & OAuth2', slug: 'api-security', description: 'mTLS, JWT validation, HMAC signatures, and API key policies.', targetScore: 80 },
      { id: 'skill_api_mon', name: 'Observability & Distributed Tracing', slug: 'observability', description: 'OpenTelemetry, Jaeger, latency SLAs, and error budget tracking.', targetScore: 80 },
    ]
  },
  {
    id: 'career_game',
    name: 'Game Engine & Graphics Developer',
    slug: 'game-developer',
    category: 'Software & Web Engineering',
    description: 'Develop real-time 3D games, physics simulations, custom render pipelines, and shader programs using Unreal Engine, Unity, and C++.',
    icon: 'Gamepad2',
    skills: [
      { id: 'skill_game_cpp_cs', name: 'C++ & C# Game Architecture', slug: 'game-languages', description: 'Object pools, gameplay framework, entity-component systems (ECS).', targetScore: 80 },
      { id: 'skill_game_gfx', name: 'Graphics APIs & Shaders (OpenGL / DirectX / Vulkan)', slug: 'graphics-shaders', description: 'HLSL/GLSL, vertex/fragment shaders, and render loops.', targetScore: 80 },
      { id: 'skill_game_math', name: '3D Math, Linear Algebra & Quaternions', slug: '3d-math', description: 'Vector projections, dot/cross products, matrix transforms, and Euler angles.', targetScore: 80 },
      { id: 'skill_game_phys', name: 'Physics & Collision Systems', slug: 'physics-collision', description: 'Rigid body dynamics, bounding boxes (AABB/OBB), and raycasting.', targetScore: 80 },
      { id: 'skill_game_perf', name: 'Frame Time Profiling & GPU Optimization', slug: 'frame-profiling', description: 'Draw call batching, LODs, occlusion culling, and memory profiling.', targetScore: 80 },
      { id: 'skill_game_ai', name: 'Gameplay Systems & Game AI', slug: 'gameplay-ai', description: 'Behavior trees, NavMesh pathfinding (A*), and state machines.', targetScore: 80 },
    ]
  },

  // ================= 2. CLOUD, DEVOPS & INFRASTRUCTURE =================
  {
    id: 'career_cloud',
    name: 'Cloud Engineer',
    slug: 'cloud-engineer',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Engineer fault-tolerant, scalable, and secure cloud infrastructure using AWS, GCP, Azure, and automated provisioning tools.',
    icon: 'Cloud',
    skills: [
      { id: 'skill_cloud_aws_gcp', name: 'AWS & GCP Core Architecture', slug: 'aws-gcp', description: 'Compute, S3/GCS, IAM policies, VPC routing, and serverless functions.', targetScore: 80 },
      { id: 'skill_cloud_k8s', name: 'Docker & Kubernetes Management', slug: 'containers-k8s', description: 'Pods, Services, StatefulSets, Ingress, and Helm chart manifests.', targetScore: 80 },
      { id: 'skill_cloud_iac', name: 'Infrastructure as Code (Terraform / Pulumi)', slug: 'iac', description: 'Declarative state, modules, drift detection, and automated provisioning.', targetScore: 80 },
      { id: 'skill_cloud_cicd', name: 'CI/CD Automation Pipelines', slug: 'cicd', description: 'GitHub Actions, GitLab CI, automated test suites, and rollback triggers.', targetScore: 80 },
      { id: 'skill_cloud_linux', name: 'Linux OS & Networking Foundations', slug: 'linux-networking', description: 'Bash scripting, systemd, DNS resolution, TCP/IP, subnets, and firewalls.', targetScore: 80 },
      { id: 'skill_cloud_sec', name: 'Cloud Security & Compliance', slug: 'cloud-security', description: 'Least privilege access, KMS encryption, secret management, and audits.', targetScore: 80 },
    ]
  },
  {
    id: 'career_devops',
    name: 'DevOps Engineer',
    slug: 'devops-engineer',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Bridge engineering and operations by building automated delivery pipelines, GitOps workflows, and self-healing environments.',
    icon: 'GitBranch',
    skills: [
      { id: 'skill_devops_gitops', name: 'GitOps & Delivery (ArgoCD / Flux)', slug: 'gitops', description: 'Declarative cluster states, continuous reconciliation, and zero-downtime rollouts.', targetScore: 80 },
      { id: 'skill_devops_iac', name: 'Terraform & CloudFormation', slug: 'iac-devops', description: 'Modular infrastructure, remote backends, and immutable infrastructure.', targetScore: 80 },
      { id: 'skill_devops_k8s', name: 'Kubernetes Production Operations', slug: 'k8s-ops', description: 'Cluster scaling, CNI plugins, CSI storage, and resource quotas.', targetScore: 80 },
      { id: 'skill_devops_script', name: 'Automation Scripting (Python & Bash)', slug: 'scripting', description: 'CLI tools, API orchestrators, and automated incident remediations.', targetScore: 80 },
      { id: 'skill_devops_obs', name: 'Observability (Prometheus / Grafana / ELK)', slug: 'observability-devops', description: 'Alertmanager, PromQL queries, dashboards, and log aggregation.', targetScore: 80 },
      { id: 'skill_devops_sec', name: 'DevSecOps & Vulnerability Scanning', slug: 'devsecops', description: 'Trivy, SonarQube, SAST/DAST, and supply chain security.', targetScore: 80 },
    ]
  },
  {
    id: 'career_sre',
    name: 'Site Reliability Engineer (SRE)',
    slug: 'site-reliability-engineer',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Apply software engineering practices to infrastructure operations, optimizing availability, latency, fault tolerance, and error budgets.',
    icon: 'Activity',
    skills: [
      { id: 'skill_sre_sli_slo', name: 'SLIs, SLOs & Error Budgeting', slug: 'sli-slo', description: 'Defining reliability targets, burn rates, and error budget policies.', targetScore: 80 },
      { id: 'skill_sre_chaos', name: 'Chaos Engineering & Resiliency', slug: 'chaos-engineering', description: 'Fault injection, circuit breaking, failover testing, and redundancy.', targetScore: 80 },
      { id: 'skill_sre_inc', name: 'Incident Response & Postmortems', slug: 'incident-response', description: 'Root Cause Analysis (RCA), blameless culture, and runbook automation.', targetScore: 80 },
      { id: 'skill_sre_dist', name: 'Distributed Systems Debugging', slug: 'distributed-debugging', description: 'Analyzing packet drops, thread contention, memory leaks, and cascading failures.', targetScore: 80 },
      { id: 'skill_sre_scale', name: 'Capacity Planning & Auto-Scaling', slug: 'capacity-planning', description: 'Load testing, horizontal pod autoscalers, and traffic forecasting.', targetScore: 80 },
      { id: 'skill_sre_code', name: 'Infrastructure Automation (Go / Python)', slug: 'sre-automation', description: 'Building custom Kubernetes operators and telemetry exporters.', targetScore: 80 },
    ]
  },
  {
    id: 'career_cloud_arch',
    name: 'Cloud Solutions Architect',
    slug: 'cloud-solutions-architect',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Design multi-region, high-availability, cost-effective enterprise cloud architectures aligned with the Well-Architected Framework.',
    icon: 'Network',
    skills: [
      { id: 'skill_ca_well_arch', name: 'Well-Architected Framework Pillars', slug: 'well-architected', description: 'Security, Reliability, Performance, Cost Optimization, Operational Excellence.', targetScore: 80 },
      { id: 'skill_ca_multi_region', name: 'Multi-Region & Disaster Recovery', slug: 'disaster-recovery', description: 'Active-Active, Active-Passive, RTO/RPO targets, and Route53 DNS failover.', targetScore: 80 },
      { id: 'skill_ca_hybrid', name: 'Hybrid & Multi-Cloud Networking', slug: 'hybrid-cloud', description: 'Direct Connect, VPN tunnels, Transit Gateways, and Peering connections.', targetScore: 80 },
      { id: 'skill_ca_finops', name: 'Cloud FinOps & Cost Optimization', slug: 'finops', description: 'Reserved instances, savings plans, auto-scaling, and lifecycle rules.', targetScore: 80 },
      { id: 'skill_ca_enterprise', name: 'Enterprise Migration Strategy', slug: 'migration-strategy', description: 'The 6 Rs of migration (Rehost, Replatform, Refactor, Repurchase, Retain, Retire).', targetScore: 80 },
      { id: 'skill_ca_gov', name: 'Cloud Governance & Identity Federation', slug: 'cloud-governance', description: 'Organization units, SCP policies, SAML 2.0, and Azure AD integration.', targetScore: 80 },
    ]
  },
  {
    id: 'career_platform',
    name: 'Platform & Developer Experience Engineer',
    slug: 'platform-engineer',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Build Internal Developer Platforms (IDP) and developer toolchains that accelerate engineering velocity and reduce cognitive load.',
    icon: 'Terminal',
    skills: [
      { id: 'skill_plat_idp', name: 'Internal Developer Platforms (Backstage / Port)', slug: 'idp-tooling', description: 'Service catalogs, software templates, and self-service portal design.', targetScore: 80 },
      { id: 'skill_plat_k8s_crds', name: 'Kubernetes Custom Resource Definitions (CRDs)', slug: 'k8s-crds', description: 'Building custom controllers, operators, and declarative abstractions.', targetScore: 80 },
      { id: 'skill_plat_devex', name: 'Developer Velocity & Tooling', slug: 'devex-metrics', description: 'DORA metrics, build acceleration, local dev setups (Tilt/Devspace).', targetScore: 80 },
      { id: 'skill_plat_env', name: 'Ephemeral Environments & Previews', slug: 'ephemeral-environments', description: 'On-demand PR environments, namespace isolation, and test teardowns.', targetScore: 80 },
      { id: 'skill_plat_ci', name: 'Unified CI/CD Frameworks', slug: 'unified-cicd', description: 'Shared pipeline libraries, monorepo tooling (Nx/Turborepo), and caching.', targetScore: 80 },
      { id: 'skill_plat_sec', name: 'Policy as Code (OPA / Kyverno)', slug: 'policy-as-code', description: 'Enforcing security, label consistency, and resource limits at deploy time.', targetScore: 80 },
    ]
  },
  {
    id: 'career_dba',
    name: 'Database Administrator (DBA)',
    slug: 'database-administrator',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Manage, optimize, backup, and ensure 99.999% uptime for mission-critical enterprise database clusters and data warehouses.',
    icon: 'Database',
    skills: [
      { id: 'skill_dba_engine', name: 'PostgreSQL / MySQL Core Engine Internals', slug: 'rdbms-internals', description: 'WAL logs, buffer pools, MVCC, lock escalation, and vacuuming.', targetScore: 80 },
      { id: 'skill_dba_index', name: 'Advanced Query Tuning & Indexing', slug: 'query-tuning', description: 'B-Tree, GIN, GiST, execution plan analysis, and partition schemes.', targetScore: 80 },
      { id: 'skill_dba_ha', name: 'High Availability & Replication', slug: 'ha-replication', description: 'Streaming replication, Patroni, logical replication, and failover automation.', targetScore: 80 },
      { id: 'skill_dba_backup', name: 'Backup, Restore & Disaster Recovery (PITR)', slug: 'backup-pitr', description: 'Point-In-Time-Recovery, pgBackRest, snapshots, and RPO/RTO verification.', targetScore: 80 },
      { id: 'skill_dba_sec', name: 'Database Security & Access Audits', slug: 'db-security', description: 'Data encryption at rest/in-transit, column-level security, and audit logs.', targetScore: 80 },
      { id: 'skill_dba_scale', name: 'Connection Pooling & Sharding', slug: 'pooling-sharding', description: 'PgBouncer, ProxySQL, Citus, horizontal partitioning, and read replicas.', targetScore: 80 },
    ]
  },
  {
    id: 'career_linux_admin',
    name: 'Linux Systems Administrator',
    slug: 'linux-systems-administrator',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Maintain, configure, secure, and troubleshoot enterprise Linux server fleets, storage arrays, and network services.',
    icon: 'TerminalSquare',
    skills: [
      { id: 'skill_lnx_os', name: 'Linux Kernel & System Administration', slug: 'linux-admin', description: 'systemd services, sysctl kernel parameters, runlevels, and package managers.', targetScore: 80 },
      { id: 'skill_lnx_shell', name: 'Advanced Shell Scripting (Bash & Python)', slug: 'shell-scripting', description: 'Cron jobs, sed/awk, regex parsing, exit status handling, and automation.', targetScore: 80 },
      { id: 'skill_lnx_net', name: 'Networking & DNS Services', slug: 'networking-services', description: 'BIND, Nginx, iptables/firewalld, TCP/IP debugging with tcpdump/ss.', targetScore: 80 },
      { id: 'skill_lnx_storage', name: 'Storage & Filesystems (LVM, ZFS, NFS)', slug: 'storage-lvm', description: 'Volume groups, inode limits, RAID configurations, and mount options.', targetScore: 80 },
      { id: 'skill_lnx_sec', name: 'Security Hardening & SELinux / AppArmor', slug: 'linux-security', description: 'SELinux contexts, SSH key enforcement, fail2ban, and CIS benchmarks.', targetScore: 80 },
      { id: 'skill_lnx_perf', name: 'System Performance Troubleshooting', slug: 'perf-troubleshooting', description: 'top, iostat, vmstat, load averages, memory fragmentation, and OOM killer.', targetScore: 80 },
    ]
  },
  {
    id: 'career_network_eng',
    name: 'Network Infrastructure Engineer',
    slug: 'network-engineer',
    category: 'Cloud, DevOps & Infrastructure',
    description: 'Design, deploy, and maintain corporate routing, switching, VPN gateways, SDN fabrics, and border gateway protocols.',
    icon: 'Network',
    skills: [
      { id: 'skill_net_routing', name: 'Routing Protocols (BGP, OSPF, EIGRP)', slug: 'routing-protocols', description: 'Autonomous systems, route propagation, metric calculations, and convergence.', targetScore: 80 },
      { id: 'skill_net_switching', name: 'Switching & VLANs (802.1Q, STP, VXLAN)', slug: 'switching-vlans', description: 'Spanning tree, trunking, packet encapsulation, and jumbo frames.', targetScore: 80 },
      { id: 'skill_net_tcpip', name: 'TCP/IP Architecture & Wireshark Analysis', slug: 'tcpip-wireshark', description: 'Three-way handshakes, TCP windowing, congestion control, and packet captures.', targetScore: 80 },
      { id: 'skill_net_firewall', name: 'Next-Gen Firewalls & VPNs (IPsec / WireGuard)', slug: 'firewalls-vpn', description: 'Stateful inspection, NAT, crypto suites, and site-to-site tunnels.', targetScore: 80 },
      { id: 'skill_net_sdn', name: 'Software Defined Networking (SDN) & Network Automation', slug: 'sdn-automation', description: 'Ansible network modules, Netmiko, Python scripting, and RESTCONF.', targetScore: 80 },
      { id: 'skill_net_dns', name: 'Enterprise DNS, DHCP & IPAM', slug: 'dns-dhcp', description: 'Authoritative zones, DNSSEC, relay agents, and IP subnet planning.', targetScore: 80 },
    ]
  },

  // ================= 3. DATA SCIENCE, ANALYTICS & ENGINEERING =================
  {
    id: 'career_ds',
    name: 'Data Scientist',
    slug: 'data-scientist',
    category: 'Data Science, Analytics & Engineering',
    description: 'Transform complex structured and unstructured datasets into mathematical models, predictive algorithms, and strategic business intelligence.',
    icon: 'BarChart2',
    skills: [
      { id: 'skill_ds_python', name: 'Python for Data Science (NumPy / Pandas)', slug: 'python-ds', description: 'Vectorization, broadcasting, DataFrame aggregations, and data manipulation.', targetScore: 80 },
      { id: 'skill_ds_stats', name: 'Statistical Modeling & Probability', slug: 'statistics', description: 'Hypothesis testing, p-values, distributions, Bayes theorem, and ANOVA.', targetScore: 80 },
      { id: 'skill_ds_ml', name: 'Supervised & Unsupervised ML', slug: 'machine-learning', description: 'Linear/Logistic regression, XGBoost, Random Forests, K-Means, and PCA.', targetScore: 80 },
      { id: 'skill_ds_feature', name: 'Feature Engineering & Data Cleaning', slug: 'feature-engineering', description: 'Imputation, scaling, one-hot encoding, and feature importance analysis.', targetScore: 80 },
      { id: 'skill_ds_eval', name: 'Model Evaluation & Validation', slug: 'model-evaluation', description: 'Cross-validation, ROC-AUC, Precision/Recall trade-off, and bias-variance tradeoff.', targetScore: 80 },
      { id: 'skill_ds_viz', name: 'Data Visualization & Storytelling', slug: 'data-viz', description: 'Seaborn, Plotly, communicating analytical insights to executive stakeholders.', targetScore: 80 },
    ]
  },
  {
    id: 'career_data_eng',
    name: 'Data Engineer',
    slug: 'data-engineer',
    category: 'Data Science, Analytics & Engineering',
    description: 'Build enterprise ETL/ELT pipelines, distributed data lakes, streaming architectures, and data warehouses at petabyte scale.',
    icon: 'Workflow',
    skills: [
      { id: 'skill_de_spark', name: 'Apache Spark & Distributed Computing', slug: 'spark', description: 'RDDs, DataFrames, Spark SQL, shuffling optimizations, and memory tuning.', targetScore: 80 },
      { id: 'skill_de_sql', name: 'Advanced SQL & Data Modeling', slug: 'sql-modeling', description: 'Star/Snowflake schemas, window functions, CTEs, and partitioning.', targetScore: 80 },
      { id: 'skill_de_stream', name: 'Streaming Systems (Kafka / Flink)', slug: 'streaming-systems', description: 'Exactly-once semantics, consumer groups, windowing, and event streaming.', targetScore: 80 },
      { id: 'skill_de_lake', name: 'Data Lakes & Warehouses (Snowflake / BigQuery / Databricks)', slug: 'data-warehousing', description: 'Delta Lake, Parquet formats, clustering keys, and serverless queries.', targetScore: 80 },
      { id: 'skill_de_orch', name: 'Pipeline Orchestration (Airflow / Prefect / dbt)', slug: 'orchestration', description: 'DAG authoring, dependency resolution, sensors, and dbt transformations.', targetScore: 80 },
      { id: 'skill_de_py', name: 'Python & Data Engineering Best Practices', slug: 'python-de', description: 'Modular pipelines, schema validation (Pydantic), and CI/CD for data.', targetScore: 80 },
    ]
  },
  {
    id: 'career_da',
    name: 'Data Analyst',
    slug: 'data-analyst',
    category: 'Data Science, Analytics & Engineering',
    description: 'Uncover trends, analyze historical KPIs, construct visual executive dashboards, and drive business decision-making.',
    icon: 'PieChart',
    skills: [
      { id: 'skill_da_sql', name: 'SQL Querying & Aggregations', slug: 'sql-analytics', description: 'GROUP BY, HAVING, subqueries, CASE WHEN, and multi-table joins.', targetScore: 80 },
      { id: 'skill_da_bi', name: 'BI Tools (Power BI / Tableau)', slug: 'bi-dashboards', description: 'DAX formulas, LOD expressions, interactive filters, and dashboard design.', targetScore: 80 },
      { id: 'skill_da_excel', name: 'Advanced Excel & Scenario Modeling', slug: 'excel-modeling', description: 'XLOOKUP, INDEX/MATCH, Pivot Tables, What-If Analysis, and Power Query.', targetScore: 80 },
      { id: 'skill_da_biz', name: 'Business Metrics & KPI Analysis', slug: 'business-kpis', description: 'Customer LTV, CAC, churn rate, retention cohorts, and funnel analytics.', targetScore: 80 },
      { id: 'skill_da_eda', name: 'Exploratory Data Analysis (EDA)', slug: 'eda', description: 'Identifying anomalies, distributions, correlation vs causation, and outliers.', targetScore: 80 },
      { id: 'skill_da_comm', name: 'Executive Presentation & Insights Communication', slug: 'insights-communication', description: 'Translating quantitative findings into actionable operational recommendations.', targetScore: 80 },
    ]
  },
  {
    id: 'career_analytics_eng',
    name: 'Analytics Engineer',
    slug: 'analytics-engineer',
    category: 'Data Science, Analytics & Engineering',
    description: 'Transform raw data warehouse records into clean, tested, documented, and production-grade dimensional data models using dbt.',
    icon: 'Boxes',
    skills: [
      { id: 'skill_ae_dbt', name: 'dbt (Data Build Tool) Core', slug: 'dbt-core', description: 'Jinja templating, macros, incremental models, and snapshot tables.', targetScore: 80 },
      { id: 'skill_ae_sql', name: 'Advanced SQL & Dimensional Modeling', slug: 'dimensional-modeling', description: 'Kimball methodology, slowly changing dimensions (SCD), and surrogate keys.', targetScore: 80 },
      { id: 'skill_ae_testing', name: 'Data Quality & Automated Testing', slug: 'data-testing', description: 'dbt tests, Great Expectations, freshness checks, and schema validations.', targetScore: 80 },
      { id: 'skill_ae_git', name: 'Git & Version-Controlled Data Ops', slug: 'data-gitops', description: 'CI/CD workflows for data models, peer reviews, and staging environments.', targetScore: 80 },
      { id: 'skill_ae_sem', name: 'Semantic Layer & Metrics Definitions', slug: 'semantic-layer', description: 'Defining company-wide standard metrics, dimensions, and caching.', targetScore: 80 },
      { id: 'skill_ae_perf', name: 'Warehouse Cost & Query Optimization', slug: 'warehouse-optimization', description: 'Partition pruning, materialized views, and compute credit tuning.', targetScore: 80 },
    ]
  },
  {
    id: 'career_bi_dev',
    name: 'Business Intelligence (BI) Developer',
    slug: 'bi-developer',
    category: 'Data Science, Analytics & Engineering',
    description: 'Design and deploy robust enterprise reporting architectures, data semantic layers, and automated telemetry dashboards.',
    icon: 'AreaChart',
    skills: [
      { id: 'skill_bi_dax', name: 'Power BI & Advanced DAX', slug: 'dax-powerbi', description: 'CALCULATE, time intelligence functions, filter context, and row context.', targetScore: 80 },
      { id: 'skill_bi_tableau', name: 'Tableau & LOD Calculations', slug: 'tableau-lod', description: 'FIXED, INCLUDE, EXCLUDE level of detail calculations and parameters.', targetScore: 80 },
      { id: 'skill_bi_schema', name: 'Data Warehouse Schemas & ETL', slug: 'bi-schemas', description: 'Fact tables, dimension tables, bridge tables, and SSIS/Power Query ETL.', targetScore: 80 },
      { id: 'skill_bi_sql', name: 'Complex SQL Data Transformations', slug: 'sql-bi', description: 'Stored procedures, views, indexing, and aggregate reporting tables.', targetScore: 80 },
      { id: 'skill_bi_governance', name: 'BI Governance & Row-Level Security (RLS)', slug: 'bi-security', description: 'Role-based access, tenant isolation, and enterprise workspace management.', targetScore: 80 },
      { id: 'skill_bi_ui', name: 'Information Design & Visual Hierarchy', slug: 'bi-ui-design', description: 'Color blindness accessibility, clutter reduction, and user interaction flow.', targetScore: 80 },
    ]
  },
  {
    id: 'career_quant',
    name: 'Quantitative Financial Analyst',
    slug: 'quantitative-analyst',
    category: 'Data Science, Analytics & Engineering',
    description: 'Build mathematical financial models, algorithmic trading strategies, risk engines, and pricing algorithms using Python and C++.',
    icon: 'TrendingUp',
    skills: [
      { id: 'skill_qa_math', name: 'Stochastic Calculus & Financial Math', slug: 'stochastic-calculus', description: 'Black-Scholes model, Brownian motion, option pricing, and Ito lemma.', targetScore: 80 },
      { id: 'skill_qa_py', name: 'Python for Quantitative Finance', slug: 'python-quant', description: 'Vectorized backtesting, SciPy optimization, and NumPy matrix algebra.', targetScore: 80 },
      { id: 'skill_qa_time', name: 'Time Series & Econometrics', slug: 'time-series', description: 'ARIMA, GARCH models, stationarity tests, and autocorrelation.', targetScore: 80 },
      { id: 'skill_qa_risk', name: 'Risk Management & VaR Modeling', slug: 'risk-var', description: 'Value at Risk (VaR), Expected Shortfall, stress testing, and Greeks.', targetScore: 80 },
      { id: 'skill_qa_data', name: 'High-Frequency & Market Microstructure Data', slug: 'market-data', description: 'Order book dynamics, tick data processing, and execution slippage.', targetScore: 80 },
      { id: 'skill_qa_cpp', name: 'C++ for Low-Latency Quantitative Execution', slug: 'cpp-quant', description: 'Memory optimization, cache locality, and lock-free execution queues.', targetScore: 80 },
    ]
  },
  {
    id: 'career_bigdata_arch',
    name: 'Big Data Architect',
    slug: 'big-data-architect',
    category: 'Data Science, Analytics & Engineering',
    description: 'Architect multi-tiered enterprise big data ecosystems, governance frameworks, and petabyte-scale distributed data meshes.',
    icon: 'Layers',
    skills: [
      { id: 'skill_bda_dist', name: 'Distributed Storage & Compute (Hadoop / HDFS / Ceph)', slug: 'distributed-storage', description: 'NameNode high availability, data block placement, and fault tolerance.', targetScore: 80 },
      { id: 'skill_bda_mesh', name: 'Data Mesh & Domain-Driven Data Architecture', slug: 'data-mesh', description: 'Data as a product, federated computational governance, and domain ownership.', targetScore: 80 },
      { id: 'skill_bda_lakehouse', name: 'Lakehouse Architectures (Iceberg / Delta / Hudi)', slug: 'lakehouse-formats', description: 'ACID transactions on object storage, metadata management, and time travel.', targetScore: 80 },
      { id: 'skill_bda_stream', name: 'Enterprise Event Streaming Fabrics', slug: 'event-fabrics', description: 'Multi-cluster Kafka mirroring, schema evolution, and backpressure.', targetScore: 80 },
      { id: 'skill_bda_sec', name: 'Data Security, Lineage & Governance (Apache Atlas / Ranger)', slug: 'data-governance', description: 'Column/row masking, tokenization, metadata tracking, and GDPR compliance.', targetScore: 80 },
      { id: 'skill_bda_cost', name: 'Large-Scale Cost & Capacity Architecture', slug: 'bigdata-cost', description: 'Tiered storage policies, spot instance computing, and compute-storage decoupling.', targetScore: 80 },
    ]
  },
  {
    id: 'career_data_gov',
    name: 'Data Governance & Quality Specialist',
    slug: 'data-governance-specialist',
    category: 'Data Science, Analytics & Engineering',
    description: 'Establish enterprise data catalogs, compliance policies (GDPR/HIPAA), data lineage tracking, and automated quality guardrails.',
    icon: 'ShieldCheck',
    skills: [
      { id: 'skill_dg_cat', name: 'Data Catalogs & Metadata Management', slug: 'data-catalogs', description: 'Collibra, Alation, metadata harvesting, and business glossary curation.', targetScore: 80 },
      { id: 'skill_dg_quality', name: 'Data Quality Frameworks & Metrics', slug: 'data-quality', description: 'Completeness, accuracy, consistency, validity, and automated anomaly alerts.', targetScore: 80 },
      { id: 'skill_dg_comp', name: 'Regulatory Compliance (GDPR, CCPA, HIPAA)', slug: 'compliance', description: 'Right to be forgotten, PII identification, consent management, and audits.', targetScore: 80 },
      { id: 'skill_dg_lineage', name: 'Data Lineage & Impact Analysis', slug: 'data-lineage', description: 'Tracking transformation pathways from source databases to downstream reports.', targetScore: 80 },
      { id: 'skill_dg_access', name: 'Access Control & Data Privacy Policies', slug: 'privacy-policies', description: 'RBAC/ABAC models, anonymization, pseudonymization, and tokenization.', targetScore: 80 },
      { id: 'skill_dg_steward', name: 'Data Stewardship & SLA Frameworks', slug: 'stewardship', description: 'Establishing data domain ownership and data-contract service level agreements.', targetScore: 80 },
    ]
  },

  // ================= 4. ARTIFICIAL INTELLIGENCE & MACHINE LEARNING =================
  {
    id: 'career_mle',
    name: 'Machine Learning Engineer',
    slug: 'machine-learning-engineer',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Architect, train, evaluate, optimize, and deploy scalable machine learning and deep learning models into production systems.',
    icon: 'BrainCircuit',
    skills: [
      { id: 'skill_mle_py', name: 'Python & Numerical Computing', slug: 'python-mle', description: 'Tensor operations, NumPy acceleration, and vectorized linear algebra.', targetScore: 80 },
      { id: 'skill_mle_dl', name: 'Deep Learning Architectures', slug: 'deep-learning', description: 'CNNs, Transformers, Attention Mechanisms, and Residual Networks.', targetScore: 80 },
      { id: 'skill_mle_frameworks', name: 'PyTorch & TensorFlow', slug: 'frameworks', description: 'Autograd, loss functions, custom training loops, and distributed data parallel.', targetScore: 80 },
      { id: 'skill_mle_ops', name: 'MLOps & Experiment Tracking', slug: 'mlops', description: 'MLflow, Weights & Biases, model registries, and data versioning (DVC).', targetScore: 80 },
      { id: 'skill_mle_deploy', name: 'Model Serving & Inference Optimization', slug: 'model-deployment', description: 'ONNX, TensorRT, Triton Inference Server, FastAPI, and quantization.', targetScore: 80 },
      { id: 'skill_mle_math', name: 'Math Foundations (Linear Algebra & Calculus)', slug: 'math-foundations', description: 'Matrix decomposition, eigenvalues, gradients, and optimization (Adam/SGD).', targetScore: 80 },
    ]
  },
  {
    id: 'career_ai_app',
    name: 'AI / LLM Application Developer',
    slug: 'ai-llm-developer',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Build enterprise generative AI applications using Large Language Models, Retrieval-Augmented Generation (RAG), and agentic workflows.',
    icon: 'Sparkles',
    skills: [
      { id: 'skill_llm_rag', name: 'Retrieval-Augmented Generation (RAG)', slug: 'rag-architecture', description: 'Chunking strategies, hybrid search (dense + sparse), reranking, and context windows.', targetScore: 80 },
      { id: 'skill_llm_vector', name: 'Vector Databases (Pinecone / Qdrant / Chroma / PGVector)', slug: 'vector-databases', description: 'Embedding models, cosine similarity, HNSW indexing, and metadata filtering.', targetScore: 80 },
      { id: 'skill_llm_agents', name: 'Agentic Architectures & Tool Calling', slug: 'agentic-ai', description: 'ReAct loops, function calling, planning agents, and LangGraph workflows.', targetScore: 80 },
      { id: 'skill_llm_prompt', name: 'Prompt Engineering & System Instructions', slug: 'prompt-engineering', description: 'Few-shot prompting, chain-of-thought, structured JSON output schemas.', targetScore: 80 },
      { id: 'skill_llm_eval', name: 'LLM Evaluation & Guardrails', slug: 'llm-evaluation', description: 'RAGAS metrics, hallucination detection, NeMo Guardrails, and safety filters.', targetScore: 80 },
      { id: 'skill_llm_api', name: 'Modern AI SDKs (Google GenAI / OpenAI / LangChain)', slug: 'ai-sdks', description: 'Streaming tokens, multi-turn chat memory, and multi-modal inputs.', targetScore: 80 },
    ]
  },
  {
    id: 'career_mlops',
    name: 'MLOps & AI Infrastructure Engineer',
    slug: 'mlops-engineer',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Build automated continuous training pipelines, feature stores, GPU compute clusters, and model monitoring infrastructure.',
    icon: 'Cpu',
    skills: [
      { id: 'skill_mlops_pipe', name: 'Automated ML Pipelines (Kubeflow / Vertex AI)', slug: 'kubeflow-vertex', description: 'Pipeline DAGs, component containerization, and reproducible training runs.', targetScore: 80 },
      { id: 'skill_mlops_store', name: 'Feature Stores (Feast / Hopsworks)', slug: 'feature-stores', description: 'Online low-latency feature serving, offline historical consistency, and drift.', targetScore: 80 },
      { id: 'skill_mlops_gpu', name: 'GPU Cluster Management & Scheduling', slug: 'gpu-scheduling', description: 'NVIDIA CUDA drivers, multi-GPU training, and Kubernetes GPU allocation.', targetScore: 80 },
      { id: 'skill_mlops_mon', name: 'Model Monitoring & Data Drift Detection', slug: 'drift-monitoring', description: 'Evidently AI, concept drift, population stability index (PSI), and latency alerts.', targetScore: 80 },
      { id: 'skill_mlops_ci', name: 'CI/CD for Machine Learning (CML)', slug: 'cml', description: 'Automated model benchmark checks before promotion to production registry.', targetScore: 80 },
      { id: 'skill_mlops_scale', name: 'Distributed Model Training (DeepSpeed / Ray)', slug: 'distributed-training', description: 'ZeRO memory optimization, pipeline parallelism, and Ray clusters.', targetScore: 80 },
    ]
  },
  {
    id: 'career_cv',
    name: 'Computer Vision (CV) Engineer',
    slug: 'computer-vision-engineer',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Develop real-time image processing, object detection, segmentation, and 3D reconstruction systems using PyTorch and OpenCV.',
    icon: 'Eye',
    skills: [
      { id: 'skill_cv_detect', name: 'Object Detection & Segmentation (YOLO / Mask R-CNN)', slug: 'object-detection', description: 'Anchor boxes, IoU, non-maximum suppression (NMS), mAP evaluation.', targetScore: 80 },
      { id: 'skill_cv_img', name: 'Image Processing & OpenCV', slug: 'opencv', description: 'Filtering, edge detection (Canny), color spaces, contours, and homography.', targetScore: 80 },
      { id: 'skill_cv_trans', name: 'Vision Transformers (ViT) & Diffusion Models', slug: 'vision-transformers', description: 'Patch embeddings, self-attention on images, and latent diffusion architectures.', targetScore: 80 },
      { id: 'skill_cv_3d', name: '3D Vision & Pose Estimation', slug: '3d-vision', description: 'Stereo depth estimation, point clouds, NeRFs, and keypoint tracking.', targetScore: 80 },
      { id: 'skill_cv_edge', name: 'Edge AI & Embedded Vision Inference', slug: 'edge-vision', description: 'TensorRT, OpenVINO, edge deployment on Raspberry Pi / Jetson.', targetScore: 80 },
      { id: 'skill_cv_eval', name: 'Dataset Annotation & Synthetic Data Generation', slug: 'cv-datasets', description: 'Active learning, data augmentation pipelines (Albumentations), and bounding boxes.', targetScore: 80 },
    ]
  },
  {
    id: 'career_nlp',
    name: 'Natural Language Processing (NLP) Specialist',
    slug: 'nlp-engineer',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Design and fine-tune transformer architectures for text summarization, sentiment analysis, entity extraction, and machine translation.',
    icon: 'MessageSquareText',
    skills: [
      { id: 'skill_nlp_trans', name: 'Transformer Architecture & Attention Mechanisms', slug: 'transformers', description: 'Multi-head attention, positional encodings, encoder-decoder vs decoder-only.', targetScore: 80 },
      { id: 'skill_nlp_ft', name: 'Model Fine-Tuning (LoRA / QLoRA / PEFT)', slug: 'fine-tuning', description: 'Parameter-efficient fine-tuning, quantization, loss curves, and learning rates.', targetScore: 80 },
      { id: 'skill_nlp_tok', name: 'Tokenization & Text Preprocessing (Byte-Pair Encoding)', slug: 'tokenization', description: 'Vocabulary size, subword algorithms (BPE/WordPiece), and embeddings.', targetScore: 80 },
      { id: 'skill_nlp_ner', name: 'Named Entity Recognition (NER) & Classification', slug: 'ner-classification', description: 'Sequence labeling, CRFs, BERT classification heads, and F1 micro/macro.', targetScore: 80 },
      { id: 'skill_nlp_eval', name: 'NLP Evaluation Metrics (BLEU / ROUGE / Perplexity)', slug: 'nlp-metrics', description: 'N-gram overlap, exact match, semantic similarity, and human alignment.', targetScore: 80 },
      { id: 'skill_nlp_hf', name: 'Hugging Face Ecosystem & Datasets', slug: 'huggingface', description: 'Transformers library, Accelerate, Trainer API, and tokenizers.', targetScore: 80 },
    ]
  },
  {
    id: 'career_deep_res',
    name: 'Deep Learning Research Scientist',
    slug: 'deep-learning-researcher',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Formulate novel neural network topologies, optimization algorithms, and loss functions to advance state-of-the-art machine intelligence.',
    icon: 'GraduationCap',
    skills: [
      { id: 'skill_dlr_theory', name: 'Advanced Neural Network Theory', slug: 'neural-theory', description: 'Universal approximation theorem, gradient descent dynamics, and generalization bounds.', targetScore: 80 },
      { id: 'skill_dlr_arch', name: 'Novel Architecture Design', slug: 'novel-architectures', description: 'State space models (Mamba), MoE (Mixture of Experts), and liquid neural nets.', targetScore: 80 },
      { id: 'skill_dlr_math', name: 'Measure Theory & Advanced Optimization', slug: 'advanced-math', description: 'Convex analysis, Riemannian manifolds, and loss landscape geometry.', targetScore: 80 },
      { id: 'skill_dlr_dist', name: 'Massive-Scale Distributed Pre-Training', slug: 'pretraining', description: '3D parallelism (tensor, pipeline, data), Megatron-LM, and FP8 precision.', targetScore: 80 },
      { id: 'skill_dlr_rl', name: 'Reinforcement Learning (RLHF / DPO / PPO)', slug: 'rl-alignment', description: 'Reward models, policy gradients, KL divergence penalties, and direct preference optimization.', targetScore: 80 },
      { id: 'skill_dlr_pub', name: 'Academic Publishing & Reproducibility', slug: 'academic-research', description: 'Ablation studies, empirical rigor, and open-source benchmark replication.', targetScore: 80 },
    ]
  },
  {
    id: 'career_gen_ai_arch',
    name: 'Generative AI Systems Architect',
    slug: 'generative-ai-architect',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Architect enterprise-scale multi-modal generative AI pipelines, governance guardrails, and model routing infrastructures.',
    icon: 'Wand2',
    skills: [
      { id: 'skill_ga_multi', name: 'Multi-Modal Generation Systems (Audio, Vision, Text)', slug: 'multimodal-systems', description: 'Cross-attention models, contrastive learning (CLIP), and text-to-speech/video.', targetScore: 80 },
      { id: 'skill_ga_route', name: 'Model Routing & Cost Optimization', slug: 'model-routing', description: 'Cascade routing, semantic caching (GPTCache), and token budget management.', targetScore: 80 },
      { id: 'skill_ga_sec', name: 'GenAI Security & Red Teaming', slug: 'genai-security', description: 'Prompt injection defense, jailbreak mitigation, and data leakage prevention.', targetScore: 80 },
      { id: 'skill_ga_rag_adv', name: 'Advanced RAG & GraphRAG', slug: 'graphrag', description: 'Knowledge graphs, Neo4j integration, hybrid retrieval, and multi-hop reasoning.', targetScore: 80 },
      { id: 'skill_ga_infra', name: 'Enterprise GenAI Governance & Compliance', slug: 'genai-governance', description: 'Copyright auditing, attribution tracking, and enterprise data privacy SLAs.', targetScore: 80 },
      { id: 'skill_ga_latency', name: 'Low-Latency Streaming Architecture', slug: 'streaming-latency', description: 'Speculative decoding, vLLM acceleration, and WebSocket streaming.', targetScore: 80 },
    ]
  },
  {
    id: 'career_autonomous',
    name: 'Autonomous Systems & Robotics AI Engineer',
    slug: 'robotics-ai-engineer',
    category: 'Artificial Intelligence & Machine Learning',
    description: 'Engineer perception, SLAM, motion planning, and control algorithms for autonomous vehicles, drones, and industrial robotics.',
    icon: 'Bot',
    skills: [
      { id: 'skill_rob_ros', name: 'Robot Operating System (ROS 2)', slug: 'ros2', description: 'Nodes, topics, actions, services, DDS middleware, and lifecycle management.', targetScore: 80 },
      { id: 'skill_rob_slam', name: 'SLAM & Sensor Fusion', slug: 'slam-fusion', description: 'Extended Kalman Filters (EKF), LiDAR odometry, and particle filters.', targetScore: 80 },
      { id: 'skill_rob_plan', name: 'Motion Planning & Trajectory Generation', slug: 'motion-planning', description: 'RRT*, A*, dynamic window approach (DWA), and collision avoidance.', targetScore: 80 },
      { id: 'skill_rob_ctrl', name: 'Control Theory & PID / MPC', slug: 'control-theory', description: 'Model Predictive Control, feedforward loops, and kinematic constraints.', targetScore: 80 },
      { id: 'skill_rob_sim', name: 'Simulation & Synthetic Environments (Gazebo / Isaac Sim)', slug: 'robotics-simulation', description: 'URDF robot models, physics engines, and domain randomization.', targetScore: 80 },
      { id: 'skill_rob_cpp', name: 'Real-Time C++ Robotics Programming', slug: 'realtime-cpp', description: 'Deterministic memory, thread affinity, and hardware abstraction layers.', targetScore: 80 },
    ]
  },

  // ================= 5. CYBERSECURITY & INFORMATION SECURITY =================
  {
    id: 'career_cyber_sec',
    name: 'Cybersecurity & SOC Analyst',
    slug: 'cybersecurity-analyst',
    category: 'Cybersecurity & Information Security',
    description: 'Monitor threat vectors, analyze security telemetry, conduct incident triage, and remediate intrusions using SIEM systems.',
    icon: 'Shield',
    skills: [
      { id: 'skill_cs_siem', name: 'SIEM & Log Analysis (Splunk / Microsoft Sentinel)', slug: 'siem-analysis', description: 'Correlation rules, query languages, parsing logs, and alert triage.', targetScore: 80 },
      { id: 'skill_cs_net', name: 'Network Security & Traffic Inspection', slug: 'network-security', description: 'Wireshark, Snort/Suricata, IDS/IPS, and malicious packet signatures.', targetScore: 80 },
      { id: 'skill_cs_threat', name: 'Threat Intelligence & MITRE ATT&CK Framework', slug: 'threat-intelligence', description: 'Tactics, Techniques, and Procedures (TTPs), IOCs, and threat actor profiling.', targetScore: 80 },
      { id: 'skill_cs_inc', name: 'Incident Response & Containment', slug: 'incident-containment', description: 'Isolation protocols, forensic evidence preservation, and eradication procedures.', targetScore: 80 },
      { id: 'skill_cs_edr', name: 'Endpoint Detection & Response (EDR / XDR)', slug: 'edr-systems', description: 'CrowdStrike, Defender for Endpoint, behavior telemetry, and process analysis.', targetScore: 80 },
      { id: 'skill_cs_vuln', name: 'Vulnerability Management & CVSS Scoring', slug: 'vulnerability-management', description: 'Nessus, Qualys, patch prioritization, and exploit analysis.', targetScore: 80 },
    ]
  },
  {
    id: 'career_pen_tester',
    name: 'Penetration Tester & Ethical Hacker',
    slug: 'penetration-tester',
    category: 'Cybersecurity & Information Security',
    description: 'Simulate adversarial cyber attacks against web applications, network perimeters, and Active Directory domains to discover vulnerabilities.',
    icon: 'Skull',
    skills: [
      { id: 'skill_pen_web', name: 'Web Application Pentesting (OWASP Top 10)', slug: 'web-pentesting', description: 'SQLi, XSS, SSRF, IDOR, authorization bypass, and Burp Suite Pro mastery.', targetScore: 80 },
      { id: 'skill_pen_net', name: 'Network Penetration & Port Exploitation', slug: 'network-pentesting', description: 'Nmap, Metasploit, banner grabbing, and pivoting across internal subnets.', targetScore: 80 },
      { id: 'skill_pen_ad', name: 'Active Directory Attacks & Domain Privilege Escalation', slug: 'active-directory-attacks', description: 'Kerberoasting, Pass-the-Hash, BloodHound graph analysis, and mimikatz.', targetScore: 80 },
      { id: 'skill_pen_priv', name: 'Linux & Windows Privilege Escalation', slug: 'privilege-escalation', description: 'SUID binaries, vulnerable services, Token manipulation, and unquoted service paths.', targetScore: 80 },
      { id: 'skill_pen_rev', name: 'Reverse Engineering & Binary Analysis', slug: 'reverse-engineering', description: 'Ghidra, IDA Pro, buffer overflows, and binary disassembly.', targetScore: 80 },
      { id: 'skill_pen_rep', name: 'Vulnerability Reporting & Remediation Guidance', slug: 'pentest-reporting', description: 'Writing executive summaries, proof-of-concept steps, and technical fix advice.', targetScore: 80 },
    ]
  },
  {
    id: 'career_appsec',
    name: 'Application Security (AppSec) Engineer',
    slug: 'application-security-engineer',
    category: 'Cybersecurity & Information Security',
    description: 'Embed security into the software development lifecycle (SDLC) through code reviews, threat modeling, and automated SAST/DAST pipelines.',
    icon: 'FileCode2',
    skills: [
      { id: 'skill_appsec_sast', name: 'SAST, DAST & SCA Pipeline Automation', slug: 'sast-dast-sca', description: 'SonarQube, Snyk, Semgrep, Checkmarx, and container vulnerability scanning.', targetScore: 80 },
      { id: 'skill_appsec_threat', name: 'Threat Modeling (STRIDE / PASTA)', slug: 'threat-modeling', description: 'Data flow diagrams (DFD), trust boundaries, and risk mitigation strategies.', targetScore: 80 },
      { id: 'skill_appsec_code', name: 'Secure Code Review & Cryptographic Implementation', slug: 'secure-code-review', description: 'Identifying race conditions, insecure deserialization, and crypto flaws.', targetScore: 80 },
      { id: 'skill_appsec_auth', name: 'Secure Authentication & Session Protocols', slug: 'secure-auth', description: 'OAuth2/OIDC flows, JWT signature verification, PKCE, and MFA enforcement.', targetScore: 80 },
      { id: 'skill_appsec_supply', name: 'Software Supply Chain Security (SBOM / SLSA)', slug: 'supply-chain-security', description: 'Dependency verification, cosign artifact signing, and in-toto attestations.', targetScore: 80 },
      { id: 'skill_appsec_api', name: 'API Security & WAF Rules', slug: 'api-security-waf', description: 'Rate-limiting, schema validation, ModSecurity, and Cloudflare WAF policies.', targetScore: 80 },
    ]
  },
  {
    id: 'career_cloud_sec',
    name: 'Cloud Security Architect',
    slug: 'cloud-security-architect',
    category: 'Cybersecurity & Information Security',
    description: 'Design zero-trust cloud architectures, IAM boundary guardrails, workload protection, and automated compliance engines.',
    icon: 'CloudRain',
    skills: [
      { id: 'skill_csa_iam', name: 'Advanced Cloud IAM & Least Privilege', slug: 'cloud-iam', description: 'ABAC, permission boundaries, SCPs, cross-account roles, and access analyzer.', targetScore: 80 },
      { id: 'skill_csa_zero', name: 'Zero Trust Architecture & Microsegmentation', slug: 'zero-trust', description: 'BeyondCorp principles, identity-aware proxies, and mTLS service mesh.', targetScore: 80 },
      { id: 'skill_csa_cspm', name: 'CSPM & CWPP (Wiz / Prisma Cloud)', slug: 'cspm-cwpp', description: 'Cloud Security Posture Management, misconfiguration alerts, and runtime defense.', targetScore: 80 },
      { id: 'skill_csa_kms', name: 'KMS, Cryptography & Secret Management', slug: 'kms-secrets', description: 'Envelope encryption, key rotation policies, and HashiCorp Vault.', targetScore: 80 },
      { id: 'skill_csa_k8s_sec', name: 'Kubernetes Cluster Security & Hardening', slug: 'k8s-security', description: 'Pod Security Standards, Falco runtime alerts, and Cilium network policies.', targetScore: 80 },
      { id: 'skill_csa_audit', name: 'Cloud Audit & Forensic Telemetry', slug: 'cloud-forensics', description: 'AWS CloudTrail, VPC Flow Logs, Athena queries, and evidence preservation.', targetScore: 80 },
    ]
  },
  {
    id: 'career_forensics',
    name: 'Digital Forensics & Incident Response (DFIR)',
    slug: 'dfir-specialist',
    category: 'Cybersecurity & Information Security',
    description: 'Investigate cyber intrusions, extract forensic artifacts from memory/disk, track adversary timelines, and construct root-cause dossiers.',
    icon: 'Search',
    skills: [
      { id: 'skill_dfir_mem', name: 'Memory Forensics (Volatility / Rekall)', slug: 'memory-forensics', description: 'Process injection, hidden DLLs, network sockets, and malicious hooks.', targetScore: 80 },
      { id: 'skill_dfir_disk', name: 'Disk & File System Forensics (Autopsy / FTK)', slug: 'disk-forensics', description: 'NTFS MFT parsing, unallocated space carving, and timeline creation.', targetScore: 80 },
      { id: 'skill_dfir_art', name: 'Windows & Linux Artifact Analysis', slug: 'system-artifacts', description: 'Shimcache, Amcache, Prefetch, Event Logs, bash history, and auth.log.', targetScore: 80 },
      { id: 'skill_dfir_mal', name: 'Malware Triage & Static/Dynamic Sandboxing', slug: 'malware-triage', description: 'PE headers, strings analysis, behavioral monitoring, and C2 extraction.', targetScore: 80 },
      { id: 'skill_dfir_chain', name: 'Chain of Custody & Evidence Integrity', slug: 'chain-of-custody', description: 'Cryptographic hashing (SHA-256), write blockers, and legal admissibility.', targetScore: 80 },
      { id: 'skill_dfir_timeline', name: 'Adversary Timeline Reconstruction', slug: 'timeline-reconstruction', description: 'Correlating cross-system logs to track initial access through data exfiltration.', targetScore: 80 },
    ]
  },
  {
    id: 'career_iam',
    name: 'Identity & Access Management (IAM) Engineer',
    slug: 'iam-engineer',
    category: 'Cybersecurity & Information Security',
    description: 'Architect single sign-on (SSO), privileged access management (PAM), directory federation, and automated user provisioning engines.',
    icon: 'KeyRound',
    skills: [
      { id: 'skill_iam_sso', name: 'SAML 2.0, OAuth 2.0 & OpenID Connect', slug: 'sso-protocols', description: 'Assertion signing, token exchanges, claims mapping, and redirect security.', targetScore: 80 },
      { id: 'skill_iam_pam', name: 'Privileged Access Management (CyberArk / BeyondTrust)', slug: 'pam-systems', description: 'Credential vaulting, session recording, just-in-time access, and rotation.', targetScore: 80 },
      { id: 'skill_iam_dir', name: 'Directory Services & Federation (Okta / Azure AD / Ping)', slug: 'directory-federation', description: 'SCIM provisioning, conditional access policies, and hybrid sync.', targetScore: 80 },
      { id: 'skill_iam_rbac', name: 'RBAC, ABAC & Policy Engineering', slug: 'rbac-abac', description: 'Role mining, least privilege enforcement, and segregation of duties (SoD).', targetScore: 80 },
      { id: 'skill_iam_mfa', name: 'Modern Authentication & Passkeys (FIDO2 / WebAuthn)', slug: 'passkeys-fido2', description: 'Hardware tokens, biometric authentication, and phishing-resistant MFA.', targetScore: 80 },
      { id: 'skill_iam_audit', name: 'Identity Governance & Access Certification', slug: 'identity-governance', description: 'SailPoint, periodic access reviews, orphan account detection, and audit trails.', targetScore: 80 },
    ]
  },
  {
    id: 'career_crypto_sec',
    name: 'Cryptography & Security Protocols Engineer',
    slug: 'cryptography-engineer',
    category: 'Cybersecurity & Information Security',
    description: 'Implement mathematical cryptographic primitives, zero-knowledge proofs, post-quantum algorithms, and secure hardware enclaves.',
    icon: 'Lock',
    skills: [
      { id: 'skill_crypt_prim', name: 'Cryptographic Primitives & Ciphers', slug: 'crypto-primitives', description: 'AES-GCM, RSA, Elliptic Curves (ECDSA / Ed25519), and SHA-3.', targetScore: 80 },
      { id: 'skill_crypt_tls', name: 'TLS 1.3 & Key Exchange Protocols', slug: 'tls-protocols', description: 'Diffie-Hellman, forward secrecy, cipher suites, and certificate validation.', targetScore: 80 },
      { id: 'skill_crypt_zkp', name: 'Zero-Knowledge Proofs (zk-SNARKs / STARKs)', slug: 'zkp', description: 'Polynomial commitments, arithmetization, and verification circuits.', targetScore: 80 },
      { id: 'skill_crypt_pqc', name: 'Post-Quantum Cryptography (PQC)', slug: 'post-quantum', description: 'Lattice-based cryptography (Kyber / Dilithium), and quantum threat models.', targetScore: 80 },
      { id: 'skill_crypt_hsm', name: 'Hardware Security Modules (HSM) & Enclaves', slug: 'hsm-enclaves', description: 'PKCS#11, AWS CloudHSM, Intel SGX, and confidential computing.', targetScore: 80 },
      { id: 'skill_crypt_side', name: 'Side-Channel Attack Mitigation', slug: 'side-channel-defense', description: 'Constant-time programming, cache timing protection, and power analysis defense.', targetScore: 80 },
    ]
  },

  // ================= 6. MOBILE, XR & SPECIALIZED SYSTEMS =================
  {
    id: 'career_mobile',
    name: 'Cross-Platform Mobile Developer',
    slug: 'mobile-developer',
    category: 'Mobile, XR & Specialized Systems',
    description: 'Build fast, native-feeling mobile applications for iOS and Android using React Native and Flutter with native bridge modules.',
    icon: 'Smartphone',
    skills: [
      { id: 'skill_mob_rn', name: 'React Native & Expo Architecture', slug: 'react-native', description: 'New Architecture (TurboModules / Fabric), navigation, and gestures.', targetScore: 80 },
      { id: 'skill_mob_flutter', name: 'Flutter & Dart Fundamentals', slug: 'flutter-dart', description: 'Widget lifecycle, RenderObjects, Provider/Riverpod state, and animations.', targetScore: 80 },
      { id: 'skill_mob_native', name: 'Native iOS & Android Interop', slug: 'native-bridges', description: 'Bridging native modules in Swift and Kotlin, permissions, and background tasks.', targetScore: 80 },
      { id: 'skill_mob_offline', name: 'Offline Storage & Data Sync (WatermelonDB / Realm)', slug: 'offline-storage', description: 'Local SQLite caching, optimistic UI updates, and background synchronization.', targetScore: 80 },
      { id: 'skill_mob_perf', name: 'Mobile Profiling & App Size Optimization', slug: 'mobile-profiling', description: 'Hermes engine, memory leak detection, 60fps animations, and asset reduction.', targetScore: 80 },
      { id: 'skill_mob_store', name: 'App Store & Google Play Release CI/CD (Fastlane)', slug: 'app-store-fastlane', description: 'Code signing, provisioning profiles, automated testing, and store review policies.', targetScore: 80 },
    ]
  },
  {
    id: 'career_ios',
    name: 'Native iOS Developer (Swift)',
    slug: 'ios-developer',
    category: 'Mobile, XR & Specialized Systems',
    description: 'Craft high-performance native iOS applications using Swift, SwiftUI, Combine, and Apple Frameworks.',
    icon: 'Apple',
    skills: [
      { id: 'skill_ios_swift', name: 'Swift Language & Concurrency', slug: 'swift-concurrency', description: 'Async/await, Actors, Structured Concurrency, Generics, and Protocols.', targetScore: 80 },
      { id: 'skill_ios_swiftui', name: 'SwiftUI & Declarative Architecture', slug: 'swiftui', description: 'View hierarchy, State/Binding, ObservableObject, and NavigationStack.', targetScore: 80 },
      { id: 'skill_ios_data', name: 'SwiftData & Core Data Persistence', slug: 'swiftdata', description: 'Model relationships, background contexts, predicates, and schema migrations.', targetScore: 80 },
      { id: 'skill_ios_perf', name: 'Instruments & Memory Profiling', slug: 'instruments-profiling', description: 'Time Profiler, Leaks, Retain cycles, ARC weak/unowned references.', targetScore: 80 },
      { id: 'skill_ios_sys', name: 'Apple Frameworks (CoreML / ARKit / WidgetKit)', slug: 'apple-frameworks', description: 'On-device neural engine inference, reality kit, and background tasks.', targetScore: 80 },
      { id: 'skill_ios_arch', name: 'iOS Architecture Patterns (MVVM / TCA / Clean)', slug: 'ios-architecture', description: 'The Composable Architecture (TCA), dependency injection, and XCTest.', targetScore: 80 },
    ]
  },
  {
    id: 'career_android',
    name: 'Native Android Developer (Kotlin)',
    slug: 'android-developer',
    category: 'Mobile, XR & Specialized Systems',
    description: 'Develop modern native Android applications using Kotlin, Jetpack Compose, Coroutines, and Clean Architecture.',
    icon: 'SmartphoneNfc',
    skills: [
      { id: 'skill_and_kotlin', name: 'Kotlin Mastery & Coroutines / Flows', slug: 'kotlin-coroutines', description: 'StateFlow, SharedFlow, suspend functions, channels, and scope builders.', targetScore: 80 },
      { id: 'skill_and_compose', name: 'Jetpack Compose UI', slug: 'jetpack-compose', description: 'Recomposition, remember/derivedStateOf, Custom Layouts, and Material 3.', targetScore: 80 },
      { id: 'skill_and_jetpack', name: 'Android Jetpack (Room / Navigation / WorkManager)', slug: 'android-jetpack', description: 'Type converters, DAO queries, deferred background workers, and deep links.', targetScore: 80 },
      { id: 'skill_and_di', name: 'Dependency Injection (Hilt / Dagger)', slug: 'hilt-dagger', description: 'Component graphs, scopes, ViewModel injection, and testing bindings.', targetScore: 80 },
      { id: 'skill_and_perf', name: 'Android Studio Profiler & App Vitals', slug: 'android-profiler', description: 'Jank tracking, memory allocations, ANRs, and R8/ProGuard shrinking.', targetScore: 80 },
      { id: 'skill_and_arch', name: 'MVI / Clean Architecture & Unit Testing', slug: 'android-architecture', description: 'Unidirectional data flow, MockK, Turbine flow testing, and Espresso.', targetScore: 80 },
    ]
  },
  {
    id: 'career_xr',
    name: 'AR / VR / Spatial Computing Engineer',
    slug: 'spatial-computing-engineer',
    category: 'Mobile, XR & Specialized Systems',
    description: 'Design immersive augmented reality and virtual reality experiences for Vision Pro, Meta Quest, and spatial headsets.',
    icon: 'Glasses',
    skills: [
      { id: 'skill_xr_unity_unreal', name: 'Unity & Unreal XR Development', slug: 'unity-unreal-xr', description: 'XR Interaction Toolkit, OpenXR standards, spatial audio, and haptics.', targetScore: 80 },
      { id: 'skill_xr_spatial', name: 'Spatial UI & 3D Interaction Design', slug: 'spatial-ui', description: 'Gaze/pinch interactions, hand tracking, passthrough portals, and depth layers.', targetScore: 80 },
      { id: 'skill_xr_visionos', name: 'visionOS & RealityKit (Swift)', slug: 'visionos-realitykit', description: 'Entities, components, volumes, windows, spaces, and Reality Composer Pro.', targetScore: 80 },
      { id: 'skill_xr_perf', name: 'XR Performance & Frame Rate Optimization', slug: 'xr-performance', description: 'Maintaining 90fps/120fps, foveated rendering, and GPU shader simplification.', targetScore: 80 },
      { id: 'skill_xr_tracking', name: '6-DoF Tracking & Computer Vision in XR', slug: '6dof-tracking', description: 'World anchoring, plane detection, mesh reconstruction, and occlusion.', targetScore: 80 },
      { id: 'skill_xr_3d', name: '3D Math, Physics & Shader Graph', slug: 'xr-shaders', description: 'Matrix operations, ray collisions, PBR materials, and custom post-processing.', targetScore: 80 },
    ]
  },
  {
    id: 'career_blockchain',
    name: 'Blockchain & Smart Contract Developer',
    slug: 'blockchain-developer',
    category: 'Mobile, XR & Specialized Systems',
    description: 'Architect decentralized applications (dApps), secure Solidity smart contracts, DeFi protocols, and token standards on EVM blockchains.',
    icon: 'Coins',
    skills: [
      { id: 'skill_bc_solidity', name: 'Solidity & EVM Internals', slug: 'solidity-evm', description: 'Gas optimization, storage slots, fallback functions, and memory layout.', targetScore: 80 },
      { id: 'skill_bc_sec', name: 'Smart Contract Security & Auditing', slug: 'contract-security', description: 'Reentrancy, front-running, integer overflow, flash loan attacks, and Slither.', targetScore: 80 },
      { id: 'skill_bc_tooling', name: 'Foundry & Hardhat Tooling', slug: 'foundry-hardhat', description: 'Fuzz testing, invariant testing, deployment scripts, and fork testing.', targetScore: 80 },
      { id: 'skill_bc_defi', name: 'DeFi Architecture & Token Standards (ERC-20, 721, 1155, 4337)', slug: 'token-standards', description: 'Automated Market Makers (AMMs), liquidity pools, and Account Abstraction.', targetScore: 80 },
      { id: 'skill_bc_dapp', name: 'Frontend Web3 (Ethers.js / Viem / Wagmi)', slug: 'web3-frontend', description: 'Wallet connections, transaction signing, RPC providers, and event listening.', targetScore: 80 },
      { id: 'skill_bc_l2', name: 'Layer 2 & Cross-Chain Bridges (Rollups / ZK / Optimistic)', slug: 'layer2-rollups', description: 'Arbitrum, Optimism, zkSync, fraud proofs, and validity proofs.', targetScore: 80 },
    ]
  },
  {
    id: 'career_iot',
    name: 'IoT Solutions Engineer',
    slug: 'iot-solutions-engineer',
    category: 'Mobile, XR & Specialized Systems',
    description: 'Architect connected edge device ecosystems, telemetry ingestion streams, MQTT gateways, and hardware-cloud integration pipelines.',
    icon: 'RadioTower',
    skills: [
      { id: 'skill_iot_mqtt', name: 'MQTT, CoAP & IoT Messaging Protocols', slug: 'mqtt-coap', description: 'QoS levels, topic hierarchies, keepalive packets, and payload compression.', targetScore: 80 },
      { id: 'skill_iot_cloud', name: 'AWS IoT Core & Azure IoT Hub', slug: 'cloud-iot', description: 'Device shadows, digital twins, IoT rules engine, and provisioning templates.', targetScore: 80 },
      { id: 'skill_iot_edge', name: 'Edge Computing & Greengrass', slug: 'edge-computing', description: 'Local lambda execution, edge inference, offline message queues, and updates.', targetScore: 80 },
      { id: 'skill_iot_sec', name: 'IoT Security & Hardware RoT', slug: 'iot-security', description: 'X.509 device certificates, secure boot, TPM chips, and over-the-air (OTA) updates.', targetScore: 80 },
      { id: 'skill_iot_net', name: 'Wireless Networking (LoRaWAN, BLE, Zigbee, Cellular IoT)', slug: 'iot-wireless', description: 'Power budget calculations, mesh networking, signal attenuation, and gateways.', targetScore: 80 },
      { id: 'skill_iot_time', name: 'Time-Series Telemetry & Ingestion Pipelines', slug: 'timeseries-ingestion', description: 'TimescaleDB, InfluxDB, downsampling policies, and sensor data cleansing.', targetScore: 80 },
    ]
  },

  // ================= 7. PRODUCT, QUALITY & ARCHITECTURE =================
  {
    id: 'career_tpm',
    name: 'Technical Product Manager (TPM)',
    slug: 'technical-product-manager',
    category: 'Product, Quality & Architecture',
    description: 'Define technical product roadmaps, translate business requirements into architecture specifications, and lead cross-functional delivery.',
    icon: 'KanbanSquare',
    skills: [
      { id: 'skill_tpm_prd', name: 'Technical PRD & Spec Authoring', slug: 'technical-prd', description: 'Writing user stories, acceptance criteria, non-functional requirements, and API specs.', targetScore: 80 },
      { id: 'skill_tpm_arch', name: 'System Architecture & Engineering Feasibility', slug: 'architecture-feasibility', description: 'Evaluating tradeoffs (build vs buy), API design, and system scalability limits.', targetScore: 80 },
      { id: 'skill_tpm_data', name: 'Data-Driven Decision Making & Product Analytics', slug: 'product-analytics', description: 'Mixpanel, Amplitude, A/B experiment design, retention analysis, and KPIs.', targetScore: 80 },
      { id: 'skill_tpm_agile', name: 'Agile Product Execution & Sprint Planning', slug: 'agile-execution', description: 'Backlog grooming, story pointing, velocity tracking, and release management.', targetScore: 80 },
      { id: 'skill_tpm_stake', name: 'Executive Stakeholder Management', slug: 'stakeholder-management', description: 'Aligning business priorities, risk mitigation, and executive presentations.', targetScore: 80 },
      { id: 'skill_tpm_cust', name: 'Customer Discovery & Market Sizing', slug: 'customer-discovery', description: 'User interviews, competitive analysis, TAM/SAM modeling, and feedback loops.', targetScore: 80 },
    ]
  },
  {
    id: 'career_qa',
    name: 'QA & Test Automation Engineer',
    slug: 'qa-automation-engineer',
    category: 'Product, Quality & Architecture',
    description: 'Design comprehensive test automation frameworks, end-to-end integration tests, load tests, and quality gates for CI/CD pipelines.',
    icon: 'CheckCircle2',
    skills: [
      { id: 'skill_qa_e2e', name: 'E2E Automation (Playwright / Cypress / Selenium)', slug: 'e2e-automation', description: 'Page Object Model, flaky test mitigation, parallel execution, and locators.', targetScore: 80 },
      { id: 'skill_qa_api', name: 'API Test Automation (Postman / REST Assured / Pytest)', slug: 'api-testing', description: 'Schema validation, auth chaining, parameterized payloads, and status codes.', targetScore: 80 },
      { id: 'skill_qa_perf', name: 'Performance & Load Testing (k6 / JMeter)', slug: 'load-testing', description: 'Virtual users, ramp-up schedules, latency percentiles (p95/p99), and bottlenecks.', targetScore: 80 },
      { id: 'skill_qa_ci', name: 'CI/CD Test Integration & Quality Gates', slug: 'test-cicd', description: 'GitHub Actions integration, test reporting (Allure), and blocking broken builds.', targetScore: 80 },
      { id: 'skill_qa_strat', name: 'Test Strategy & Test Pyramid Architecture', slug: 'test-pyramid', description: 'Unit vs integration vs E2E balance, boundary value analysis, and equivalence partitioning.', targetScore: 80 },
      { id: 'skill_qa_data', name: 'Test Data Management & Mocking', slug: 'test-data-mocking', description: 'WireMock, MSW, synthetic dataset seeding, and state resets.', targetScore: 80 },
    ]
  },
  {
    id: 'career_solutions_arch',
    name: 'Enterprise Solutions Architect',
    slug: 'enterprise-solutions-architect',
    category: 'Product, Quality & Architecture',
    description: 'Bridge customer business challenges with scalable enterprise technology stacks, integration patterns, and migration roadmaps.',
    icon: 'Network',
    skills: [
      { id: 'skill_sa_patterns', name: 'Enterprise Integration Patterns', slug: 'integration-patterns', description: 'Event-driven, publish-subscribe, canonical data models, and ETL bridges.', targetScore: 80 },
      { id: 'skill_sa_cloud', name: 'Cloud & Hybrid Reference Architectures', slug: 'cloud-reference-arch', description: 'High availability, multi-tier systems, Disaster Recovery (DR), and VPC peering.', targetScore: 80 },
      { id: 'skill_sa_sec', name: 'Enterprise Security & Compliance Governance', slug: 'enterprise-security', description: 'SOC 2, ISO 27001, FedRAMP, zero-trust network access, and encryption.', targetScore: 80 },
      { id: 'skill_sa_cost', name: 'TCO & Capacity Modeling', slug: 'tco-modeling', description: 'Total cost of ownership, ROI calculations, and resource sizing.', targetScore: 80 },
      { id: 'skill_sa_presales', name: 'Technical Pre-Sales & Executive Consulting', slug: 'technical-presales', description: 'Proof-of-concept (PoC) delivery, RFP responses, and C-suite alignment.', targetScore: 80 },
      { id: 'skill_sa_scale', name: 'Scalability & Fault Tolerance Design', slug: 'scalability-design', description: 'Stateless services, horizontal scaling, caching strategies, and circuit breakers.', targetScore: 80 },
    ]
  },
  {
    id: 'career_eng_manager',
    name: 'Engineering Manager / Technical Lead',
    slug: 'engineering-manager',
    category: 'Product, Quality & Architecture',
    description: 'Lead high-performing software teams, mentor engineers, drive technical roadmap execution, and foster an inclusive engineering culture.',
    icon: 'Users',
    skills: [
      { id: 'skill_em_people', name: 'People Management & Career Coaching', slug: 'people-management', description: '1-on-1 coaching, performance reviews, promotion frameworks, and retention.', targetScore: 80 },
      { id: 'skill_em_deliv', name: 'Engineering Delivery & Project Execution', slug: 'engineering-delivery', description: 'Scrum/Kanban execution, sprint velocity, bottleneck resolution, and risk tracking.', targetScore: 80 },
      { id: 'skill_em_arch', name: 'Technical Leadership & Architecture Reviews', slug: 'tech-leadership', description: 'RFC processes, ADRs (Architecture Decision Records), and code health standards.', targetScore: 80 },
      { id: 'skill_em_hire', name: 'Hiring & Team Building', slug: 'hiring-interviewing', description: 'Designing fair rubric-based interview loops, recruiting, and onboarding.', targetScore: 80 },
      { id: 'skill_em_org', name: 'Cross-Functional Collaboration & Strategy', slug: 'cross-functional', description: 'Partnering with Product, Design, QA, and executive leadership.', targetScore: 80 },
      { id: 'skill_em_culture', name: 'Psychological Safety & Engineering Culture', slug: 'engineering-culture', description: 'Blameless retrospectives, operational excellence, and continuous learning.', targetScore: 80 },
    ]
  },
  {
    id: 'career_scrum_master',
    name: 'Scrum Master & Agile Delivery Lead',
    slug: 'scrum-master',
    category: 'Product, Quality & Architecture',
    description: 'Facilitate agile ceremonies, remove team blockers, champion continuous improvement, and maximize engineering flow.',
    icon: 'Flame',
    skills: [
      { id: 'skill_sm_cero', name: 'Scrum Ceremonies & Facilitation', slug: 'scrum-ceremonies', description: 'Sprint Planning, Daily Standups, Sprint Reviews, and Actionable Retrospectives.', targetScore: 80 },
      { id: 'skill_sm_kanban', name: 'Kanban & Flow Optimization', slug: 'kanban-flow', description: 'WIP limits, cycle time, lead time, and cumulative flow diagrams (CFD).', targetScore: 80 },
      { id: 'skill_sm_block', name: 'Impediment Removal & Team Protection', slug: 'impediment-removal', description: 'Unblocking cross-team dependencies, shielding engineers, and escalation paths.', targetScore: 80 },
      { id: 'skill_sm_coach', name: 'Agile Coaching & Organizational Transformation', slug: 'agile-coaching', description: 'Instilling agile values, psychological safety, and self-organizing teams.', targetScore: 80 },
      { id: 'skill_sm_metrics', name: 'Agile Metrics & Burn-Down Analytics', slug: 'agile-metrics', description: 'Velocity consistency, sprint burn-down charts, and predictability modeling.', targetScore: 80 },
      { id: 'skill_sm_scaled', name: 'Scaled Agile Frameworks (SAFe / LeSS)', slug: 'scaled-agile', description: 'PI Planning, Scrum of Scrums, release trains, and enterprise synchronization.', targetScore: 80 },
    ]
  },
  {
    id: 'career_devrel',
    name: 'Developer Advocate / DevRel Engineer',
    slug: 'developer-advocate',
    category: 'Product, Quality & Architecture',
    description: 'Champion developer communities, create technical tutorials and open-source SDK sample apps, and represent developer feedback to product teams.',
    icon: 'Megaphone',
    skills: [
      { id: 'skill_dr_content', name: 'Technical Writing & Content Creation', slug: 'technical-writing', description: 'Authoring clear documentation, blog posts, architecture guides, and tutorials.', targetScore: 80 },
      { id: 'skill_dr_code', name: 'Sample Apps & Open-Source Demos', slug: 'sample-apps', description: 'Building production-ready reference implementations in TypeScript/Python/Go.', targetScore: 80 },
      { id: 'skill_dr_speak', name: 'Public Speaking & Tech Talks', slug: 'public-speaking', description: 'Keynote delivery, conference presentations, workshops, and live coding demos.', targetScore: 80 },
      { id: 'skill_dr_comm', name: 'Community Engagement & Discord/Forum Moderation', slug: 'community-engagement', description: 'Nurturing developer forums, organizing hackathons, and responding to issues.', targetScore: 80 },
      { id: 'skill_dr_feedback', name: 'Developer Feedback Loop to Product', slug: 'developer-feedback', description: 'Translating friction points, DX bugs, and feature requests into product backlog.', targetScore: 80 },
      { id: 'skill_dr_dx', name: 'Developer Experience (DX) Auditing', slug: 'dx-auditing', description: 'Time-to-Hello-World testing, SDK ergonomics, and API usability assessments.', targetScore: 80 },
    ]
  },
  {
    id: 'career_design_sys',
    name: 'UI/UX & Design Systems Engineer',
    slug: 'design-systems-engineer',
    category: 'Product, Quality & Architecture',
    description: 'Bridge Figma design tokens with scalable, accessible React/Web component libraries and comprehensive documentation.',
    icon: 'Palette',
    skills: [
      { id: 'skill_ds_tokens', name: 'Design Tokens & CSS Architecture', slug: 'design-tokens', description: 'Style Dictionary, color scales, typography ramps, and dynamic theme switching.', targetScore: 80 },
      { id: 'skill_ds_comp', name: 'Component Library Architecture (React / TypeScript)', slug: 'component-library', description: 'Compound components, polymorphism (asChild), props contracts, and headless UI.', targetScore: 80 },
      { id: 'skill_ds_story', name: 'Storybook & Component Documentation', slug: 'storybook', description: 'Controls, automated visual regression tests, documentation MDX, and variants.', targetScore: 80 },
      { id: 'skill_ds_a11y', name: 'Accessibility (ARIA / Keyboard Navigation)', slug: 'a11y-design-systems', description: 'Focus trapping, screen reader announcements, color contrast, and APG patterns.', targetScore: 80 },
      { id: 'skill_ds_figma', name: 'Figma to Code Integration', slug: 'figma-code', description: 'Auto-layout translation, Figma REST API, plugin development, and sync scripts.', targetScore: 80 },
      { id: 'skill_ds_package', name: 'NPM Packaging & Versioning (Changesets / Semantic Release)', slug: 'npm-packaging', description: 'Tree-shaking, ESM/CJS exports, bundle size budgets, and breaking changes.', targetScore: 80 },
    ]
  }
];

// Rich representative question bank covering core domains with 15 questions per category
export const SEED_QUESTIONS: SeedQuestion[] = [
  // ================= SOFTWARE / DSA QUESTIONS =================
  {
    id: 'q_swe_1',
    careerId: 'career_swe',
    skillId: 'skill_swe_dsa',
    questionText: 'Which data structure operates strictly on a First-In-First-Out (FIFO) ordering principle?',
    options: ['Stack', 'Queue', 'Binary Search Tree', 'Max Heap'],
    correctAnswer: 1,
    explanation: 'A Queue adheres to the FIFO (First-In, First-Out) principle where elements are enqueued at the rear and dequeued from the front.',
    difficulty: 'Easy'
  },
  {
    id: 'q_swe_2',
    careerId: 'career_swe',
    skillId: 'skill_swe_dsa',
    questionText: 'What is the average time complexity for searching an element in a balanced Binary Search Tree (BST) with N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctAnswer: 1,
    explanation: 'In a balanced BST (such as an AVL or Red-Black tree), the tree height is O(log N), making lookup, insertion, and deletion O(log N) on average.',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_3',
    careerId: 'career_swe',
    skillId: 'skill_swe_dsa',
    questionText: 'What is the worst-case time complexity of standard Quicksort without randomized pivot selection?',
    options: ['O(N log N)', 'O(N)', 'O(N²)', 'O(2^N)'],
    correctAnswer: 2,
    explanation: 'When the array is already sorted or reverse-sorted and the first or last element is consistently chosen as pivot, Quicksort degrades to O(N²).',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_4',
    careerId: 'career_swe',
    skillId: 'skill_swe_dsa',
    questionText: 'Which algorithmic paradigm is best suited for solving the 0/1 Knapsack Problem with integer weights?',
    options: ['Greedy Choice Property', 'Dynamic Programming', 'Divide and Conquer', 'Linear Search'],
    correctAnswer: 1,
    explanation: 'The 0/1 Knapsack problem exhibits optimal substructure and overlapping subproblems, making Dynamic Programming O(N*W) the canonical solution.',
    difficulty: 'Hard'
  },
  {
    id: 'q_swe_5',
    careerId: 'career_swe',
    skillId: 'skill_swe_java',
    questionText: 'What will be the output of the following Java snippet?',
    codeSnippet: `String s1 = new String("SkillGap");
String s2 = "SkillGap";
System.out.println((s1 == s2) + " " + (s1.equals(s2)));`,
    options: ['true true', 'false true', 'true false', 'false false'],
    correctAnswer: 1,
    explanation: '`s1 == s2` compares heap memory reference addresses (false because `new` allocates outside string pool), while `.equals()` compares value content (true).',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_6',
    careerId: 'career_swe',
    skillId: 'skill_swe_java',
    questionText: 'In Java, which keyword ensures that a variable read and written is always atomic and synchronized directly with main memory across threads?',
    options: ['transient', 'volatile', 'final', 'synchronized'],
    correctAnswer: 1,
    explanation: 'The `volatile` modifier establishes a happens-before relationship ensuring reads and writes bypass CPU L1/L2 caches and go directly to main memory.',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_7',
    careerId: 'career_swe',
    skillId: 'skill_swe_py',
    questionText: 'What will the following Python code snippet evaluate to?',
    codeSnippet: `a = [1, 2, 3]
b = a
b.append(4)
print(len(a))`,
    options: ['3', '4', 'TypeError', 'IndexError'],
    correctAnswer: 1,
    explanation: 'Variables in Python are object references. Assigning `b = a` points `b` to the identical list object in memory, so mutating `b` mutates `a`.',
    difficulty: 'Easy'
  },
  {
    id: 'q_swe_8',
    careerId: 'career_swe',
    skillId: 'skill_swe_py',
    questionText: 'Which Python mechanism is used to implement lazy evaluation that produces values on-demand rather than allocating entire collections in memory?',
    options: ['List Comprehension', 'Generators & yield', 'Lambda expressions', 'Decorators'],
    correctAnswer: 1,
    explanation: 'Generators using `yield` return an iterator that yields one item at a time with O(1) memory overhead.',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_9',
    careerId: 'career_swe',
    skillId: 'skill_swe_design',
    questionText: 'In SOLID principles, what does the "L" (Liskov Substitution Principle) mandate?',
    options: [
      'Modules should have only one reason to change.',
      'Derived classes must be substitutable for their base classes without altering program correctness.',
      'High-level modules should not depend on low-level modules.',
      'Interfaces should be granular and client-specific.'
    ],
    correctAnswer: 1,
    explanation: 'Liskov Substitution states that objects of a superclass should be replaceable with objects of its subclasses without breaking application behavior.',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_10',
    careerId: 'career_swe',
    skillId: 'skill_swe_design',
    questionText: 'Which architectural pattern prevents cascading failures across microservices by immediately returning a fallback response when a dependency is unresponsive?',
    options: ['Saga Pattern', 'Circuit Breaker', 'Event Sourcing', 'CQRS'],
    correctAnswer: 1,
    explanation: 'The Circuit Breaker pattern trips open after a threshold of downstream failures, avoiding thread starvation and protecting upstream callers.',
    difficulty: 'Hard'
  },
  {
    id: 'q_swe_11',
    careerId: 'career_swe',
    skillId: 'skill_swe_sql',
    questionText: 'In relational databases, which isolation level completely eliminates Dirty Reads, Non-Repeatable Reads, and Phantom Reads?',
    options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'],
    correctAnswer: 3,
    explanation: 'Serializable is the strictest ACID transaction isolation level, guaranteeing that concurrent transactions execute as if strictly serial.',
    difficulty: 'Hard'
  },
  {
    id: 'q_swe_12',
    careerId: 'career_swe',
    skillId: 'skill_swe_sql',
    questionText: 'What is the primary operational difference between a Clustered Index and a Non-Clustered Index?',
    options: [
      'A clustered index stores pointers, while non-clustered stores the physical table data.',
      'A table can have multiple clustered indexes, but only one non-clustered index.',
      'A clustered index dictates the physical storage order of rows on disk (only 1 per table).',
      'Clustered indexes are only supported in NoSQL databases.'
    ],
    correctAnswer: 2,
    explanation: 'The clustered index physically sorts table rows on disk based on key values, which is why a table can have exactly one clustered index.',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_13',
    careerId: 'career_swe',
    skillId: 'skill_swe_git',
    questionText: 'What happens when you run `git rebase main` on a feature branch compared to `git merge main`?',
    options: [
      'Rebase creates a new merge commit, preserving the exact parallel commit history.',
      'Rebase replays feature commits on top of main tip, producing a clean linear history.',
      'Rebase deletes all commits on the main branch permanently.',
      'Rebase only stages uncommitted workspace files.'
    ],
    correctAnswer: 1,
    explanation: '`git rebase` rewrites history by sequentially applying feature branch commits onto the latest commit of the target branch, resulting in a linear graph.',
    difficulty: 'Medium'
  },
  {
    id: 'q_swe_14',
    careerId: 'career_swe',
    skillId: 'skill_swe_dsa',
    questionText: 'Which graph traversal algorithm uses a Queue data structure and is optimal for finding the shortest path in an unweighted graph?',
    options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Kruskal Algorithm', 'Floyd-Warshall'],
    correctAnswer: 1,
    explanation: 'Breadth-First Search (BFS) explores all neighbors at the current depth level before moving deeper, making it optimal for unweighted shortest paths.',
    difficulty: 'Easy'
  },
  {
    id: 'q_swe_15',
    careerId: 'career_swe',
    skillId: 'skill_swe_design',
    questionText: 'What is the main benefit of applying Inversion of Control (IoC) / Dependency Injection in large software codebases?',
    options: [
      'It maximizes coupling between high-level and low-level modules for speed.',
      'It decouples object creation from business logic, making components easily testable and mockable.',
      'It automatically compiles TypeScript into native C code.',
      'It removes the need for database migrations.'
    ],
    correctAnswer: 1,
    explanation: 'Dependency Injection delegates the instantiation of dependencies to an external injector, drastically increasing modularity and testability.',
    difficulty: 'Medium'
  }
];

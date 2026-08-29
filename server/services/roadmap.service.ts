import { CalculatedSkillResult } from './scoring.service.js';
import { db, RoadmapRecord, RoadmapTaskRecord } from '../db/index.js';

interface TaskTemplate {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

const SKILL_TASK_MAP: Record<string, TaskTemplate[]> = {
  // Software Developer
  'skill_swe_dsa': [
    { title: 'Master Core Array & String Two-Pointer Patterns', description: 'Implement two-pointer, sliding window, and prefix sum techniques on real interview problems.', priority: 'High' },
    { title: 'Build Linked Lists, Stacks, and Monotonic Queues', description: 'Implement custom memory pointers, reverse linked lists in place, and evaluate nested expressions.', priority: 'High' },
    { title: 'Binary Trees & Binary Search Tree Validations', description: 'Practice DFS/BFS traversals, lowest common ancestor, and balanced BST rebalancing invariants.', priority: 'Medium' },
    { title: 'Graph Traversals (Dijkstra & Topological Sort)', description: 'Model dependency resolution using adjacency lists, Kahn algorithm, and cycle detection.', priority: 'Medium' }
  ],
  'skill_swe_algo': [
    { title: 'Dynamic Programming & Memoization Patterns', description: 'Decompose 1D and 2D state transitions (0/1 Knapsack, Coin Change, Longest Common Subsequence).', priority: 'High' },
    { title: 'Sorting & Binary Search on Answer Space', description: 'Implement customized comparator quicksort and binary searching monotonic predicates.', priority: 'Medium' },
    { title: 'Backtracking & Pruning Optimization', description: 'Solve N-Queens and Subset Sum with strict state pruning to prevent combinatorial explosion.', priority: 'Medium' }
  ],
  'skill_swe_java': [
    { title: 'Java Memory Model & Concurrency Primitives', description: 'Study synchronized blocks, volatile keywords, ReentrantLocks, and ThreadPoolExecutors.', priority: 'High' },
    { title: 'JVM Internals & Garbage Collection Tuning', description: 'Analyze heap generations (Young, Old, Metaspace), G1GC vs ZGC flags, and memory leaks.', priority: 'Medium' },
    { title: 'Modern Java Streams & Functional Interfaces', description: 'Refactor imperative loops into declarative Stream pipelines and Optional monads.', priority: 'Low' }
  ],
  'skill_swe_py': [
    { title: 'Idiomatic Python Generators & Memory Profiling', description: 'Use yield expressions for streaming data pipelines and profile memory using tracemalloc.', priority: 'High' },
    { title: 'Python Concurrency: Asyncio vs Multiprocessing', description: 'Bypass GIL limitations for CPU-bound tasks using multiprocessing and handle I/O with asyncio.', priority: 'Medium' },
    { title: 'Advanced Decorators & Context Managers', description: 'Author reusable function wrappers with functools.wraps and contextlib managers.', priority: 'Low' }
  ],
  'skill_swe_sql': [
    { title: 'Database Indexing & Query Execution Plans', description: 'Analyze EXPLAIN ANALYZE output, B-Tree index selectivity, and composite index ordering.', priority: 'High' },
    { title: 'ACID Transactions & Isolation Levels', description: 'Mitigate dirty reads, non-repeatable reads, and phantom reads using PostgreSQL isolation levels.', priority: 'Medium' },
    { title: 'Complex JOINs & Common Table Expressions (CTEs)', description: 'Write recursive CTEs for hierarchical tree queries and window partition aggregations.', priority: 'Low' }
  ],
  'skill_swe_prob': [
    { title: 'Systematic Edge-Case Deconstruction', description: 'Practice defensive input boundary testing (integer overflow, empty inputs, singletons).', priority: 'High' },
    { title: 'Trade-off Analysis (Latency vs Memory Footprint)', description: 'Document architectural trade-offs in design docs comparing compute vs storage caching.', priority: 'Medium' }
  ],
  'skill_swe_prog': [
    { title: 'Clean Architecture & SOLID Design Principles', description: 'Refactor tightly coupled code into dependency-injected decoupled modules.', priority: 'High' },
    { title: 'Unit Testing & Test-Driven Development (TDD)', description: 'Write resilient unit test suites with mocking frameworks and >85% branch coverage.', priority: 'Medium' }
  ],

  // Web Developer
  'skill_web_react': [
    { title: 'Advanced React Hooks & Custom Hook Architecture', description: 'Build reusable hooks with memoization, ref callbacks, and decoupled event handling.', priority: 'High' },
    { title: 'State Management & Reconciliation Optimization', description: 'Diagnose wasted re-renders using React DevTools Profiler and implement selective selectors.', priority: 'High' },
    { title: 'Server Components & Code Splitting', description: 'Implement dynamic lazy imports and suspense boundaries for optimal first paint.', priority: 'Medium' }
  ],
  'skill_web_js': [
    { title: 'Deep Dive into Event Loop & Microtask Queue', description: 'Master Promise scheduling, macrotask vs microtask ordering, and non-blocking timers.', priority: 'High' },
    { title: 'TypeScript Generics & Utility Types', description: 'Build strongly typed schemas using conditional types, template literals, and infer keywords.', priority: 'High' },
    { title: 'Prototype Inheritance & Scope Closures', description: 'Master lexical scoping, closure memory lifecycles, and prototypal chain lookups.', priority: 'Medium' }
  ],
  'skill_web_sec': [
    { title: 'XSS, CSRF & Content Security Policy (CSP)', description: 'Implement nonces, sanitize untrusted HTML, and configure strict SameSite cookie attributes.', priority: 'High' },
    { title: 'JWT Token Rotation & Secure Storage', description: 'Configure HttpOnly secure cookies and refresh token rotation architectures.', priority: 'Medium' }
  ],
  'skill_web_perf': [
    { title: 'Core Web Vitals Optimization (LCP, INP, CLS)', description: 'Optimize critical rendering path, eliminate render-blocking CSS, and preload hero assets.', priority: 'High' },
    { title: 'Client-Side Caching & Service Workers', description: 'Implement stale-while-revalidate caching and offline progressive web app shell patterns.', priority: 'Medium' }
  ],
  'skill_web_node': [
    { title: 'Node.js Stream Processing & Backpressure', description: 'Pipe large data streams without memory exhaustion using pipeline and transform streams.', priority: 'High' },
    { title: 'Express Middleware & Centralized Error Handlers', description: 'Design robust async error boundaries, rate limiting, and request ID correlation.', priority: 'Medium' }
  ],
  'skill_web_api': [
    { title: 'RESTful Contract Design & HTTP Status Idempotency', description: 'Design standardized RESTful endpoints with pagination, filtering, and OpenAPI specs.', priority: 'High' }
  ],
  'skill_web_html_css': [
    { title: 'Modern CSS Grid & Container Queries', description: 'Build fluid layouts with CSS subgrid, container queries, and clamp() typography.', priority: 'Medium' }
  ],

  // Data Scientist
  'skill_ds_python': [
    { title: 'NumPy Vectorization & High-Throughput Pandas', description: 'Replace slow iterrows loops with vectorized matrix multiplications and memory-optimized dtypes.', priority: 'High' }
  ],
  'skill_ds_stats': [
    { title: 'Hypothesis Testing & A/B Experimentation', description: 'Calculate statistical power, sample size requirements, and perform two-sample t-tests.', priority: 'High' }
  ],
  'skill_ds_ml': [
    { title: 'Ensemble Learning with XGBoost & LightGBM', description: 'Tune gradient boosting hyperparameters (learning rate, max depth, subsample) with cross-validation.', priority: 'High' }
  ],
  'skill_ds_eval': [
    { title: 'Imbalanced Dataset Evaluation & PR-AUC', description: 'Implement SMOTE oversampling and evaluate Precision-Recall curves over raw accuracy.', priority: 'High' }
  ],
  'skill_ds_sql': [
    { title: 'SQL Window Functions & Cohort Aggregations', description: 'Compute rolling 7-day moving averages, retention cohorts, and lead/lag retention metrics.', priority: 'High' }
  ],

  // ML Engineer
  'skill_mle_dl': [
    { title: 'Transformer Self-Attention & Multi-Head Implementation', description: 'Code scaled dot-product attention from scratch and implement positional encodings.', priority: 'High' }
  ],
  'skill_mle_frameworks': [
    { title: 'PyTorch Custom Datasets & Distributed Training', description: 'Implement torch.utils.data DataLoader with multiprocessing and DistributedDataParallel (DDP).', priority: 'High' }
  ],
  'skill_mle_deploy': [
    { title: 'Model Quantization & ONNX Runtime Serving', description: 'Convert FP32 models to INT8 ONNX graph with Triton/FastAPI for sub-10ms inference.', priority: 'High' }
  ],
  'skill_mle_ops': [
    { title: 'MLflow Tracking & Continuous Model Monitoring', description: 'Automate experiment parameter logging and setup drift detection alerts.', priority: 'High' }
  ],

  // Data Analyst
  'skill_da_sql': [
    { title: 'Advanced SQL Query Optimization & Joins', description: 'Master multi-table joins, subqueries, and grouping with HAVING clauses.', priority: 'High' }
  ],
  'skill_da_excel': [
    { title: 'Modern Spreadsheet Modeling with XLOOKUP & Dynamic Arrays', description: 'Build automated financial models using XLOOKUP, FILTER, and Pivot Tables.', priority: 'High' }
  ],
  'skill_da_biz': [
    { title: 'SaaS Metric Frameworks (CAC, LTV, Retention)', description: 'Calculate unit economics and build customer lifecycle cohort models.', priority: 'High' }
  ],
  'skill_da_stats': [
    { title: 'Descriptive & Inferential Statistical Analysis', description: 'Detect data skewness, compute interquartile ranges, and interpret correlation vs causation.', priority: 'High' }
  ],

  // Cloud Engineer
  'skill_cloud_docker_k8s': [
    { title: 'Kubernetes Pod Deployment & Ingress Routing', description: 'Write declarative Kubernetes manifests with health probes, resources, and HPA autoscaling.', priority: 'High' }
  ],
  'skill_cloud_iac': [
    { title: 'Modular Terraform & State Locking', description: 'Write reusable Terraform modules with S3/GCS remote backend and DynamoDB state locking.', priority: 'High' }
  ],
  'skill_cloud_aws_gcp': [
    { title: 'VPC Networking, Security Groups & IAM Least Privilege', description: 'Configure public/private subnets, NAT gateways, and least-privilege IAM roles.', priority: 'High' }
  ],
  'skill_cloud_sec': [
    { title: 'KMS Secret Management & Zero-Trust Policies', description: 'Automate secret rotation using cloud KMS and enforce encryption at rest and in transit.', priority: 'High' }
  ]
};

export class RoadmapService {
  /**
   * Generates a tailored roadmap based on the user's actual weakest skills and largest gaps.
   */
  static generatePersonalizedRoadmap(
    userId: string,
    careerId: string,
    assessmentId: string,
    skillScores: CalculatedSkillResult[]
  ): RoadmapRecord & { tasks: RoadmapTaskRecord[] } {
    // Sort skills by gap descending (largest gap first = highest priority)
    const sortedSkills = [...skillScores].sort((a, b) => b.gap - a.gap);

    const generatedTasks: Omit<RoadmapTaskRecord, 'id' | 'createdAt'>[] = [];
    let orderIndex = 1;

    for (const skill of sortedSkills) {
      const templates = SKILL_TASK_MAP[skill.skillId] || [
        {
          title: `Master Core Foundations of ${skill.skillName}`,
          description: `Focus on closing the identified ${skill.gap}% gap in ${skill.skillName} with targeted practice and code projects.`,
          priority: skill.gap > 25 ? 'High' : skill.gap > 10 ? 'Medium' : 'Low'
        }
      ];

      // If the skill has a high gap, take all templates; if low gap, take top 1-2
      const countToTake = skill.gap >= 25 ? templates.length : skill.gap >= 10 ? Math.min(2, templates.length) : 1;
      const selected = templates.slice(0, countToTake);

      for (const t of selected) {
        generatedTasks.push({
          roadmapId: '', // populated after roadmap creation
          userId,
          title: t.title,
          description: t.description,
          skillId: skill.skillId,
          skillName: skill.skillName,
          priority: skill.gap >= 25 ? 'High' : t.priority,
          status: 'PENDING',
          completionPercentage: 0,
          order: orderIndex++
        });
      }
    }

    // Create the roadmap record in DB
    const roadmap = db.createRoadmap({
      userId,
      careerId,
      assessmentId,
      totalTasks: generatedTasks.length,
      completedTasks: 0,
      progressPercentage: 0
    });

    // Assign roadmapId and save tasks
    const tasksWithId = generatedTasks.map(t => ({
      ...t,
      roadmapId: roadmap.id
    }));

    const savedTasks = db.saveRoadmapTasks(tasksWithId);

    return {
      ...roadmap,
      tasks: savedTasks
    };
  }
}

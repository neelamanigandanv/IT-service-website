import { ServicePillar, BlogPost, CaseStudy, CareerRole, PartnerTier } from '../types';
import agenticAiImage from '../assets/blog/agentic-ai.svg';
import platformMigrationImage from '../assets/blog/platform-migration.svg';
import b2bAttributionImage from '../assets/blog/b2b-attribution.svg';
import strategicDebtImage from '../assets/blog/strategic-debt.svg';

export const blogPosts: BlogPost[] = [
  {
    id: 'agentic-ai-operations',
    title: 'The Shift from Passive AI to Autonomous Agentic Workflows in B2B',
    category: 'AI & Automation',
    readTime: '6 min read',
    date: 'March 14, 2026',
    image: agenticAiImage,
    author: {
      name: 'Dr. Aris Thorne',
      role: 'Head of Applied AI, Nexora',
      avatar: 'AT',
    },
    excerpt:
      'Why chat interfaces are only a transition phase, and how autonomous multi-agent workflows coordinate routine work across business systems. Learn how teams retain human oversight for important decisions while reducing repetitive back-office tasks.',
    takeaways: [
      'Chatbots inform humans; agentic workflows take verified actions across enterprise APIs.',
      'Human-in-the-loop validation triggers only when anomaly confidence drops below 97%.',
      'Real ROI comes from multi-step tool execution, not raw text generation.',
    ],
    content: [
      'For the past three years, corporate AI initiatives have been dominated by conversational assistants. While helpful for drafting emails, chatbots fundamentally rely on human initiative to copy, paste, and enact changes.',
      'The true productivity inflection point occurs when AI agents are granted structured tool access: executing queries, reconciling discrepancies between ERP and warehouse manifests, and sending verified updates autonomously.',
      'Nexora’s approach implements strict guardrails: sandboxed execution environments, idempotency checks on every state change, and immediate human escalations when confidence falls below rigorous thresholds.',
    ],
  },
  {
    id: 'modern-b2b-architecture',
    title: 'Zero-Downtime Platform Migration: An Engineering Blueprint for Scale',
    category: 'Tech & Engineering',
    readTime: '8 min read',
    date: 'February 28, 2026',
    image: platformMigrationImage,
    author: {
      name: 'Marcus Vance',
      role: 'Principal Systems Architect',
      avatar: 'MV',
    },
    excerpt:
      'How we decoupled a monolithic core handling $400M in annual transactional volume into resilient, event-driven microservices.',
    takeaways: [
      'Strangler Fig patterns prevent the catastrophic "big-bang" rewrite trap.',
      'Dual-writing data layers verify parity before flipping production read traffic.',
      'Edge routing enables granular user cohort rollouts with microsecond latency.',
    ],
    content: [
      'Complete system rewrites are notorious for exceeding budgets and failing launch dates. When handling millions in critical customer transactions, a single hour of disruption can permanently erode buyer trust.',
      'By implementing the Strangler Fig pattern, we systematically peel away discrete domain services—authentication, checkout, reporting—placing them on cloud-native serverless runtimes.',
      'Using dual-writing pipelines, we ran old and new databases concurrently for 30 days, algorithmically comparing 100M+ records to guarantee mathematical consistency before making the final DNS cutover.',
    ],
  },
  {
    id: 'b2b-cro-attribution',
    title: 'Attribution Beyond Last-Click: Building a Predictable B2B Growth Engine',
    category: 'Digital Growth',
    readTime: '5 min read',
    date: 'February 12, 2026',
    image: b2bAttributionImage,
    author: {
      name: 'Elena Rostova',
      role: 'VP of Growth & Conversion',
      avatar: 'ER',
    },
    excerpt:
      'Last-click attribution is misleading your executive team. Here is how modern B2B leaders map complex 6-month buying journeys.',
    takeaways: [
      'The modern B2B buying committee averages 7.4 stakeholders across 34 digital touches.',
      'First-touch builds category recall, mid-funnel content builds internal consensus.',
      'Syncing CRM deal stages back into paid advertising signals optimizes for revenue, not cheap clicks.',
    ],
    content: [
      'If your marketing team claims LinkedIn Ads are underperforming because deals "close from direct traffic," you are looking at an incomplete map. B2B decision makers rarely click an ad and swipe a credit card on the spot.',
      'They research, bookmark, share in Slack, attend webinars, and finally return weeks later through direct URL input. Without multi-touch attribution, organizations starve their most profitable top-of-funnel channels.',
      'We connect server-side event tracking directly to HubSpot deal velocity, allowing ad platforms to bid specifically on prospects likely to progress to proposal stages rather than casual ebook downloaders.',
    ],
  },
  {
    id: 'strategic-tech-debt',
    title: 'Strategic Debt vs. Toxic Debt: When to Rewrite and When to Ship',
    category: 'Strategy & Consulting',
    readTime: '7 min read',
    date: 'January 22, 2026',
    image: strategicDebtImage,
    author: {
      name: 'Claire Moreau',
      role: 'Managing Partner, Strategy',
      avatar: 'CM',
    },
    excerpt:
      'Technical debt is not inherently evil; unmanaged debt is. How executive teams evaluate build-vs-buy decisions with mathematical rigor.',
    takeaways: [
      'Speed-to-market is financial leverage; intentional shortcutting can be rational.',
      'Debt becomes toxic when velocity drops by more than 30% per quarter.',
      'A formal 14-day technical audit exposes invisible interest charges on engineering payroll.',
    ],
    content: [
      'In early company stages, taking on technical debt is analogous to taking on venture funding: it buys speed in exchange for future payment obligations. However, failing to refinance that debt leads to paralysis.',
      'We guide leadership teams through a structured debt triage: isolating core competitive differentiation (which must be custom-built and immaculate) from non-core utilities (which should be commoditized off-the-shelf SaaS).',
      'The result is a clear capital allocation plan that lets developers ship new features at day-one velocity without risking platform collapse.',
    ],
  },
];

export const servicePillars: ServicePillar[] = [
  {
    id: 'strategy',
    pageId: 'business-growth-consulting',
    short: 'Strategy',
    name: 'Business Growth & Consulting',
    tagline: 'Strategic Clarity, Unit Economics & Scaling Blueprints',
    title: 'Strategy, Audits & Roadmaps',
    audience: 'Founders, CEOs & Executive Boards',
    quote: 'We need strategic direction, tech audits, or GTM roadmaps before committing significant capital.',
    summary:
      'A clearer view of what comes next. Align your growth ambitions, operational realities, and investment decisions around a battle-tested roadmap that eliminates costly missteps.',
    icon: 'compass',
    tags: ['Scaling Roadmaps', 'Bottleneck Audits', 'Build-vs-Buy', 'GTM Strategy', 'Unit Economics'],
    services: [
      'Growth Strategy & Scaling Roadmaps',
      'Business & Operational Bottleneck Audits',
      'Go-To-Market (GTM) & Pricing Strategy',
      'Unit Economics, Margin & Profitability Modeling',
      'Build-vs-Buy Technology Appraisals',
      'Executive Advisory & Quarterly Board Alignment',
    ],
    capabilities: [
      {
        title: 'Diagnostic Architecture & Bottleneck Audits',
        description:
          'Deep forensic evaluation of revenue pipelines, operational friction points, and tech stack debt to reveal where value is leaking.',
      },
      {
        title: 'Pragmatic 12-to-36 Month Growth Roadmaps',
        description:
          'Phased milestone plans prioritizing quick wins alongside defensible compounding enterprise advantages.',
      },
      {
        title: 'Pricing Architecture & Monitization Design',
        description:
          'Data-backed pricing packages, packaging tiers, and expansion loop models to maximize Customer Lifetime Value (LTV).',
      },
      {
        title: 'Cross-Functional Executive Alignment',
        description:
          'Ensuring board members, executive leadership, and delivery leads share identical definitions of success and KPIs.',
      },
    ],
    deliverables: [
      'Comprehensive Operational Audit Dossier',
      '14-Day Rapid Clarification Blueprint',
      'Interactive Unit Economics & Financial Simulation Model',
      'Go-To-Market Execution Playbook with Resource Allocations',
    ],
    kpis: [
      { stat: '3.8x', label: 'Average Pipeline Acceleration' },
      { stat: '35%', label: 'Overhead Waste Reduction' },
      { stat: '100%', label: 'Leadership Strategic Consensus' },
    ],
  },
  {
    id: 'engineering',
    pageId: 'tech-engineering',
    short: 'Engineering',
    name: 'Tech & Engineering',
    tagline: 'Custom Software, Resilient Platforms & High-Velocity Systems',
    title: 'Software & Platform Scale',
    audience: 'CTOs, VPs of Engineering & Product Leaders',
    quote: 'We need to build, modernize, or scale custom software with zero downtime and ironclad maintainability.',
    summary:
      'Digital foundations that move your business forward. From customer-facing platforms to high-throughput backend infrastructure, engineered for performance, modularity, and long-term scale.',
    icon: 'code',
    tags: ['Web Apps', 'Custom Software', 'CRM Engineering', 'Cloud & DevOps', 'API Modernization'],
    services: [
      'Enterprise Web Apps & Custom Software',
      'Corporate Websites & Interactive Digital Platforms',
      'eCommerce & Multi-Vendor Marketplace Platforms',
      'CRM, ERP & Business System Engineering',
      'AI-Led Engineering Products & Microservices',
      'API Integrations & Legacy System Modernization',
      'Cloud Architecture, DevOps & 24/7 SLA Support',
    ],
    capabilities: [
      {
        title: 'Modern Distributed Architectures',
        description:
          'Microservices, event-driven streaming, and modular frontends built with modern type-safe standards.',
      },
      {
        title: 'Zero-Downtime Migration & Modernization',
        description:
          'Migrate mission-critical legacy codebases incrementally without disruption to customer transactions or SLA breaches.',
      },
      {
        title: 'Performance & Latency Engineering',
        description:
          'Optimizing core web vitals, database query planning, multi-region edge caching, and server compute costs.',
      },
      {
        title: 'DevOps & Automated CI/CD Pipelines',
        description:
          'Automated canary releases, infrastructure as code (Terraform), and real-time observability telemetry.',
      },
    ],
    deliverables: [
      'Production-Grade Source Code Repositories & Documentation',
      'Zero-Downtime Deployment & Canary Pipeline Infrastructure',
      'Comprehensive End-to-End Test Suites (95%+ Coverage)',
      'Security Hardening, SOC2/ISO Readiness & Penetration Defense Reports',
    ],
    kpis: [
      { stat: '99.99%', label: 'Historical Uptime Record' },
      { stat: '<150ms', label: 'Average API Response Latency' },
      { stat: '0', label: 'Downtime Deployment Record' },
    ],
  },
  {
    id: 'ai',
    pageId: 'ai-automation',
    short: 'AI Automation',
    name: 'AI Automation & Intelligent Solutions',
    tagline: 'Autonomous Agents, Document Intelligence & Connected Operations',
    title: 'AI & Workflow Automation',
    audience: 'COOs, Head of Operations & Digital Transformation Directors',
    quote: 'We want to eliminate manual operational friction with practical, secure AI agents and end-to-end automation.',
    summary:
      'Less repetitive work. More room to move. Practical, production-grade AI that connects your human teams, institutional knowledge, and operational toolsâ€”with safe guardrails and measurable ROI.',
    icon: 'spark',
    tags: ['AI Agents', 'Document Processing', 'Internal Copilots', 'RAG Knowledge Bases', 'Automated Workflows'],
    services: [
      'End-to-End Workflow & Multi-Step Process Automation',
      'Autonomous AI Agents & Specialized Support Assistants',
      'Intelligent Document & Unstructured Data Processing (OCR/LLM)',
      'Enterprise AI Knowledge Search & Internal Copilots',
      'Automated Reporting, Anomaly Detection & Smart Alerts',
      'Enterprise AI Governance, Security & Safe Rollout Frameworks',
    ],
    capabilities: [
      {
        title: 'Autonomous Multi-Agent Workflows',
        description:
          'Coordinated agent swarms that extract, validate, reconcile, and synchronize operational data across disparate software systems.',
      },
      {
        title: 'Private Retrieval Augmented Generation (RAG)',
        description:
          'High-accuracy semantic search indexing internal contracts, wikis, tickets, and guidelines with zero model training data leakage.',
      },
      {
        title: 'Structured Extraction from Complex Documents',
        description:
          'Process PDFs, bills of lading, invoices, and legal filings with 99%+ accuracy and human-in-the-loop review queues.',
      },
      {
        title: 'Proactive Alerting & Operational Anomaly Detection',
        description:
          'Continuous operational telemetry that flags discrepancies before they impact customers or inventory.',
      },
    ],
    deliverables: [
      'Custom Agent Workflows & API Connectors',
      'Enterprise RAG Knowledge Architecture with Role-Based Access',
      'Human-in-the-Loop Verification Dashboard',
      'Privacy & Compliance Isolation Architecture (SOC2 Compliant)',
    ],
    kpis: [
      { stat: '92%', label: 'Automated Extraction Accuracy' },
      { stat: '78%', label: 'Manual Task Time Saved' },
      { stat: '$180k+', label: 'Average Annual Operational Savings' },
    ],
  },
  {
    id: 'growth',
    pageId: 'digital-growth',
    short: 'Digital Growth',
    name: 'Digital Growth & Experience',
    tagline: 'Demand Capture, Conversion Engineering & Multi-Channel Attribution',
    title: 'Demand, Conversion & ROI',
    audience: 'CMOs, VPs of Marketing & Growth Directors',
    quote: 'We need qualified B2B pipeline, higher conversion velocity, and predictable revenue attribution.',
    summary:
      'Make every digital touchpoint generate compounding value. Connect paid acquisition, organic visibility, conversion rate optimization, and deep CRM attribution to turn buyer interest into closed contracts.',
    icon: 'chart',
    tags: ['SEO', 'Paid Media', 'CRO', 'GA4 & HubSpot', 'Attribution Modeling', 'Conversion Design'],
    services: [
      'High-Intent B2B Search Engine Optimization (SEO)',
      'Performance Marketing & Precision Paid Acquisition',
      'Conversion Rate Optimization (CRO) & Interactive Funnels',
      'High-Converting Landing Pages & Product Experience Design',
      'Analytics, CRM & Marketing Automation (GA4 & HubSpot)',
      'Multi-Touch Attribution Modeling & Revenue Intelligence',
    ],
    capabilities: [
      {
        title: 'Algorithmic Organic Search (Technical & Content SEO)',
        description:
          'Capture high-intent commercial keywords and build programmatic topic clusters that position you as the definitive authority.',
      },
      {
        title: 'Full-Funnel Paid Acquisition & Retargeting',
        description:
          'Hyper-targeted LinkedIn, Google Ads, and account-based advertising targeting exact decision-makers and buying committees.',
      },
      {
        title: 'Scientific Split Testing & User Behavioral Flow',
        description:
          'Heatmaps, session replay analysis, and micro-copy experiments systematically removing onboarding roadblocks.',
      },
      {
        title: 'Closed-Loop Revenue Attribution Systems',
        description:
          'Tie every marketing dollar spent to signed contracts and renewals inside HubSpot, Salesforce, or custom data warehouses.',
      },
    ],
    deliverables: [
      'Full Technical SEO & Semantic Architecture Blueprint',
      'High-Conversion Design System for Marketing Pages',
      'Consolidated GA4, Server-Side Tracking & CRM Pipeline Dashboard',
      'Weekly Multi-Variant Testing Roadmap & Empirical Scorecards',
    ],
    kpis: [
      { stat: '3.4x', label: 'Average Return on Ad Spend (ROAS)' },
      { stat: '+42%', label: 'Demo-to-Opportunity Conversion' },
      { stat: '100%', label: 'Closed-Loop Pipeline Visibility' },
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'finledger-core',
    title: 'FinLedger Core: Platform Re-Architecture & Scale',
    client: 'FinLedger Global Banking',
    industry: 'Financial Services & Payments',
    service: 'Tech & Engineering',
    impactMetrics: [
      { stat: '65%', label: 'Faster Execution Speed' },
      { stat: '40%', label: 'Shorter Onboarding Time' },
      { stat: '99.99%', label: 'SLA Availability Achieved' },
      { stat: '$2.4M', label: 'Annual Infrastructure Savings' },
    ],
    challenge:
      'FinLedgerâ€™s legacy monolithic infrastructure was collapsing under heavy peak trading volume, resulting in periodic transaction lag, slow customer KYC verification, and ballooning AWS server expenditures.',
    solution:
      'Engineered a distributed microservices platform using Go, TypeScript, and Kafka event streaming. Migrated customer accounts with zero downtime while introducing automated automated compliance screening.',
    outcome:
      'System throughput increased by 400%, customer onboarding dropped from 48 hours to under 4 minutes, and infrastructure maintenance costs were reduced by 35% annually.',
    quote: {
      text: 'Nexora engineered an elegant solution that handled our 10x volume spike during market volatility without a single dropped packet.',
      author: 'David Chen',
      role: 'Chief Technology Officer, FinLedger',
    },
  },
  {
    id: 'cargoflow-ai',
    title: 'CargoFlow AI: Autonomous Logistics Document Intelligence',
    client: 'CargoFlow Global Freight',
    industry: 'Supply Chain & Logistics',
    service: 'AI Automation & Intelligent Solutions',
    impactMetrics: [
      { stat: '92%', label: 'Automated Data Extraction' },
      { stat: '$180k', label: 'Net Annual Cost Reduction' },
      { stat: '14 Sec', label: 'Per-Manifest Processing Time' },
      { stat: '0.04%', label: 'Exception Escalation Rate' },
    ],
    challenge:
      'CargoFlowâ€™s operations staff manually parsed thousands of non-standard customs forms, bills of lading, and freight invoices every day, causing customs clearance delays and costly demurrage fees.',
    solution:
      'Deployed a custom OCR and LLM multimodal processing agent capable of extracting complex tables, multi-currency values, and tariff codes into their proprietary logistics TMS.',
    outcome:
      'Manual clerical work was reduced by 85%, freeing up operations specialists to manage customer relationships while processing volume surged 300% without adding headcount.',
    quote: {
      text: 'From painful manual document scanning to completely hands-free automated clearance. Nexora saved us thousands of hours every single month.',
      author: 'Sarah Jenkins',
      role: 'VP of Global Operations, CargoFlow',
    },
  },
  {
    id: 'shoppulse-growth',
    title: 'ShopPulse: High-Conversion B2B SaaS Engine',
    client: 'ShopPulse Commerce Suite',
    industry: 'B2B Software & eCommerce',
    service: 'Digital Growth & Experience',
    impactMetrics: [
      { stat: '3.4x', label: 'ROAS on Paid Acquisition' },
      { stat: '+28%', label: 'Checkout & Signup Conversion' },
      { stat: '140%', label: 'Increase in Qualified Demos' },
      { stat: '-32%', label: 'Customer Acquisition Cost (CAC)' },
    ],
    challenge:
      'ShopPulse had outstanding software but suffered from disjointed brand messaging, low organic visibility, and an ad budget bleeding money into clicks that never turned into sales conversations.',
    solution:
      'Rebuilt their entire digital acquisition architecture: redesigned key landing funnels with high-converting interactive calculators, revamped GA4 and HubSpot lifecycle attribution, and targeted high-intent ICP keywords.',
    outcome:
      'Conversion rates surged within 60 days, CAC dropped by nearly a third, and marketing was able to definitively prove ROI down to the individual customer renewal level.',
    quote: {
      text: 'Growth stopped feeling like random bets. Nexora connected the dots between ad spend, web experience, and actual signed contracts.',
      author: 'Rachel Nair',
      role: 'VP of Marketing, ShopPulse',
    },
  },
  {
    id: 'vanguard-consulting',
    title: 'Vanguard Health: Strategic GTM & Bottleneck Resolution',
    client: 'Vanguard Digital Health',
    industry: 'Healthcare Technology',
    service: 'Business Growth & Consulting',
    impactMetrics: [
      { stat: '14 Days', label: 'To Complete Audit & Clarity' },
      { stat: '$1.2M', label: 'Wasted Capital Preempted' },
      { stat: '18 Mo', label: 'Accelerated Time to Market' },
      { stat: '100%', label: 'Board Approval on First Review' },
    ],
    challenge:
      'Vanguardâ€™s executive board was deadlocked between building a massive proprietary telemedicine hospital portal or partnering with existing health networks, risking 18 months of burn without consensus.',
    solution:
      'Delivered a rigorous 14-day bottleneck audit and build-vs-buy economic analysis, interviewing clinical directors, assessing HIPAA compliance hurdles, and outlining clear modular milestones.',
    outcome:
      'Unanimous board alignment achieved. The company deployed a modular hybrid model in 4 months, saving $1.2M in capital that was redirected into hospital sales expansion.',
    quote: {
      text: 'Nexora brought total clarity to what was previously our most contentious strategic debate. We moved forward with absolute confidence.',
      author: 'Dr. Michael Sterling',
      role: 'Chief Executive Officer, Vanguard Health',
    },
  },
];

export const careerRoles: CareerRole[] = [
  {
    id: 'staff-fullstack-engineer',
    title: 'Staff Full-Stack Software Engineer',
    department: 'Engineering',
    location: 'Remote (US / Europe / Global)',
    type: 'Full-time',
    experience: '6+ years',
    description:
      'Lead the architecture and delivery of high-performance web applications, distributed APIs, and scalable customer platforms for tier-1 enterprise clients.',
    responsibilities: [
      'Architect robust TypeScript, React, Next.js, and Node.js enterprise applications.',
      'Collaborate directly with client CTOs and engineering teams to modernize legacy monoliths.',
      'Champion code quality, automated test coverage, and continuous deployment best practices.',
      'Mentor senior and mid-level engineers across agile project pods.',
    ],
    requirements: [
      'Proven track record delivering mission-critical web platforms at scale.',
      'Deep mastery of modern JavaScript/TypeScript, React, distributed systems, and PostgreSQL/Redis.',
      'Experience with cloud infrastructure (AWS/GCP/Cloudflare) and Docker/Kubernetes.',
      'Excellent written and verbal technical communication skills.',
    ],
  },
  {
    id: 'ai-solutions-architect',
    title: 'Principal AI Solutions Architect',
    department: 'AI & Automation',
    location: 'Hybrid / Remote',
    type: 'Full-time',
    experience: '5+ years',
    description:
      'Design, build, and deploy custom agentic workflows, multi-modal LLM integrations, and enterprise RAG systems with strict security and reliability benchmarks.',
    responsibilities: [
      'Prototype and ship autonomous agent pipelines integrating with ERPs, CRMs, and document queues.',
      'Implement robust evaluation frameworks, guardrails, and anomaly detection.',
      'Advise enterprise clients on private model deployments, SOC2 compliance, and data privacy.',
      'Work with product teams to design intuitive human-in-the-loop interfaces.',
    ],
    requirements: [
      'Hands-on experience deploying LLM architectures, vector databases (Pinecone/Milvus), and LangChain/LlamaIndex.',
      'Strong background in Python, PyTorch, asynchronous API design, and cloud deployments.',
      'Understanding of enterprise security, tenant isolation, and regulatory constraints.',
    ],
  },
  {
    id: 'b2b-growth-director',
    title: 'B2B Growth & Performance Director',
    department: 'Digital Growth',
    location: 'Remote',
    type: 'Full-time',
    experience: '5+ years',
    description:
      'Own end-to-end demand capture, conversion funnels, and revenue attribution strategies for our fast-scaling technology clients.',
    responsibilities: [
      'Design paid acquisition campaigns across LinkedIn, Google Ads, and account-based marketing platforms.',
      'Conduct rigorous A/B testing on landing pages, user flows, and product onboarding sequences.',
      'Build attribution models connecting ad clicks to closed CRM pipeline in HubSpot and Salesforce.',
      'Work alongside designers and copywriters to produce high-converting digital assets.',
    ],
    requirements: [
      'Demonstrated history of driving measurable B2B pipeline growth and customer acquisition.',
      'Deep command of GA4, server-side tagging, HubSpot, and attribution modeling methodologies.',
      'Strong analytical mindset with ability to translate complex data into executive recommendations.',
    ],
  },
  {
    id: 'management-consultant',
    title: 'Senior Business & Growth Consultant',
    department: 'Strategy & Consulting',
    location: 'Remote / New York / London',
    type: 'Full-time',
    experience: '5+ years',
    description:
      'Lead strategic client audits, evaluate unit economics, craft go-to-market roadmaps, and advise CEOs on scalable operational transformation.',
    responsibilities: [
      'Lead 14-day executive scoping and operational bottleneck audits.',
      'Model pricing tiers, margin optimization, and expansion economics.',
      'Produce comprehensive executive deliverables and facilitate board-level strategy workshops.',
      'Bridge the gap between business objectives and technical execution teams.',
    ],
    requirements: [
      'Background in top-tier management consulting, venture operations, or high-growth tech leadership.',
      'Strong financial modeling and strategic presentation skills.',
      'Exceptional stakeholder empathy and boardroom presence.',
    ],
  },
];

export const partnerTiers: PartnerTier[] = [
  {
    category: 'Cloud & Infrastructure Partners',
    description:
      'We partner with leading cloud providers to build hyper-resilient, globally distributed architectures.',
    partners: [
      {
        name: 'Amazon Web Services',
        tag: 'Advanced Tier Services Partner',
        description: 'Certified cloud architects delivering resilient AWS serverless, ECS, and multi-region infrastructure.',
      },
      {
        name: 'Google Cloud Platform',
        tag: 'Premier Partner',
        description: 'Expertise in BigQuery, Google Kubernetes Engine (GKE), and Vertex AI infrastructure.',
      },
      {
        name: 'Cloudflare',
        tag: 'Edge Acceleration Partner',
        description: 'Deploying edge compute workers, zero-trust enterprise security, and global CDN acceleration.',
      },
    ],
  },
  {
    category: 'Artificial Intelligence & Data Ecosystem',
    description:
      'Deep partnerships with leading AI research labs and data platforms to deliver secure enterprise intelligence.',
    partners: [
      {
        name: 'OpenAI Enterprise',
        tag: 'Deployment Partner',
        description: 'Access to enterprise-grade private GPT models with strict zero-data-retention guarantees.',
      },
      {
        name: 'Anthropic',
        tag: 'AI Safety & Workflows',
        description: 'Leveraging Claude for high-context document analysis, legal parsing, and complex reasoning.',
      },
      {
        name: 'Pinecone Vector DB',
        tag: 'Certified Solution Partner',
        description: 'High-speed, sub-millisecond semantic search indexing for enterprise RAG deployments.',
      },
      {
        name: 'Snowflake',
        tag: 'Data Cloud Partner',
        description: 'Modern data warehousing, reverse ETL, and unified corporate intelligence architecture.',
      },
    ],
  },
  {
    category: 'Revenue, Marketing & Payments',
    description:
      'Connecting customer acquisition, subscription lifecycle, and revenue billing seamlessly.',
    partners: [
      {
        name: 'HubSpot',
        tag: 'Elite Solutions Partner',
        description: 'End-to-end CRM implementations, marketing automation workflows, and lifecycle pipeline attribution.',
      },
      {
        name: 'Stripe',
        tag: 'Verified Partner',
        description: 'Custom subscription billing engines, marketplace payout infrastructure, and global payment compliance.',
      },
    ],
  },
];

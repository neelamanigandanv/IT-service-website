import { ServicePillar, CaseStudy, CareerRole, PartnerTier } from '../types';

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
      'Less repetitive work. More room to move. Practical, production-grade AI that connects your human teams, institutional knowledge, and operational tools—with safe guardrails and measurable ROI.',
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
      "FinLedger's legacy monolithic core was struggling under peak trading volume. Transaction processing slowed during market spikes, KYC verification took days, and infrastructure costs kept climbing. The platform had become a bottleneck to growth and a risk to customer trust.",
    approach:
      'We began with a domain and dependency audit to map critical transaction flows, compliance checkpoints, and failure points. From there, we defined a strangler migration plan that prioritized high-risk services first, set reliability SLOs, and established a zero-downtime release path so the business could keep operating throughout the transformation.',
    solution:
      'We re-architected the platform into domain-based microservices using Go, TypeScript, and Kafka event streaming. Core services were containerized on Kubernetes, customer data was migrated incrementally with dual-write safeguards, and automated KYC/compliance screening was built into the onboarding workflow.',
    outcome:
      'System throughput increased 4x, customer onboarding dropped from 48 hours to under 4 minutes, and the platform achieved 99.99% availability. FinLedger reduced annual infrastructure spend by $2.4M while gaining a foundation that scales with demand.',
    techStack: ['Go', 'TypeScript', 'Node.js', 'Kafka', 'PostgreSQL', 'Redis', 'Kubernetes', 'AWS', 'Terraform'],
    quote: {
      text: "Nexora didn't just patch our code; they completely revolutionized how our banking infrastructure scales. The team is incredibly sharp.",
      author: 'Sarah Jenkins',
      role: 'CTO, FinLedger',
    },
  },
  {
    id: 'cargoflow-ai',
    title: 'CargoFlow: AI Logistics & Route Optimization',
    client: 'CargoFlow Logistics',
    industry: 'Supply Chain & Logistics',
    service: 'AI Automation & Intelligent Solutions',
    impactMetrics: [
      { stat: '90%', label: 'Routing Decisions Automated' },
      { stat: '25%', label: 'Reduction in Fuel Costs' },
      { stat: '3.5x', label: 'Faster Dispatch Cycles' },
      { stat: '99.9%', label: 'Document Processing Accuracy' },
    ],
    challenge:
      'CargoFlow managed 5,000+ daily shipments with spreadsheets and manual dispatcher decisions. Route planning was slow, fuel costs were rising, and document handling errors created delays across hubs and customer deliveries.',
    approach:
      'We shadowed dispatch and operations teams to understand real-world constraints, then mapped the highest-friction decisions: route assignment, exception handling, and document intake. We designed a human-in-the-loop rollout, starting with decision support before moving to automated routing with clear override controls and audit logs.',
    solution:
      'We built an AI-powered logistics control layer that ingests orders, traffic, vehicle capacity, and delivery windows to generate optimized routes in real time. An intelligent document pipeline extracted and validated shipment data, while a dispatcher dashboard surfaced recommendations, exceptions, and performance metrics.',
    outcome:
      'CargoFlow automated 90% of routing decisions, cut fuel costs by 25%, and made dispatch cycles 3.5x faster. Document processing reached 99.9% accuracy, reducing delays and giving operations leaders real-time visibility across the network.',
    techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'OpenAI API', 'LangChain', 'Google Maps API', 'AWS'],
    quote: {
      text: 'The ROI on the AI dispatch agent was visible in the first month. Our operators finally have the headspace to focus on exceptions instead of routine data entry.',
      author: 'Marcus Thorne',
      role: 'Head of Operations, CargoFlow',
    },
  },
  {
    id: 'shoppulse-growth',
    title: 'ShopPulse: Conversion Rate & Revenue Scaling',
    client: 'ShopPulse E-Commerce',
    industry: 'B2B & B2C E-commerce',
    service: 'Digital Growth & Experience',
    impactMetrics: [
      { stat: '220%', label: 'YoY Qualified Pipeline Growth' },
      { stat: '-35%', label: 'Lower Cost Per Acquisition' },
      { stat: '3.2x', label: 'Conversion Rate Increase' },
      { stat: '$14M', label: 'Attributed Revenue in Q1' },
    ],
    challenge:
      'ShopPulse had strong brand traffic but weak revenue efficiency. Paid spend was rising, conversion paths were fragmented across devices, and the team lacked a reliable view of which channels and messages actually drove qualified purchases.',
    approach:
      'We ran a full-funnel audit across ads, landing pages, checkout, and analytics. Using session replay, cohort analysis, and attribution modeling, we identified drop-off points and misaligned spend, then prioritized experiments by revenue impact and implementation effort.',
    solution:
      'We rebuilt key landing and product flows with a performance-focused UX, introduced a CRO experimentation program, and restructured paid campaigns around high-intent audiences. A clean analytics and attribution setup connected ad spend to pipeline and revenue so decisions were based on trusted data.',
    outcome:
      'ShopPulse increased conversion rate by 3.2x, lowered cost per acquisition by 35%, and grew qualified pipeline by 220% year over year. The new growth system attributed $14M in Q1 revenue and gave the team a repeatable playbook for scaling.',
    techStack: ['Next.js', 'TypeScript', 'GA4', 'Google Tag Manager', 'BigQuery', 'Looker Studio', 'HubSpot', 'Google Ads', 'Meta Ads'],
    quote: {
      text: "We finally have a predictable growth engine. Nexora aligned our brand, our site, and our ad spend to generate pipeline we can actually trust.",
      author: 'Elena Rodriguez',
      role: 'VP of Marketing, ShopPulse',
    },
    detailHeroImage: `${import.meta.env.BASE_URL}images/case-study/shoppulse-hero.jpg`,
    detailHeroImageAlt: 'Laptop and glass screen showing growth charts',
    detailIntro:
      'Conversion rate and revenue scaling for a B2B and B2C e-commerce brand. We rebuilt the path from paid traffic to qualified purchases and gave the team data they can trust.',
    overviewParagraphs: [
      'ShopPulse had strong brand traffic but weak revenue efficiency. Paid spend was rising, conversion paths were fragmented across devices, and the team lacked a reliable view of which channels and messages actually drove qualified purchases.',
      'The brand did not need more visitors first. It needed to understand what visitors did after they arrived, where they left, and which spend was bringing buyers rather than clicks.',
      'Our work covered ads, landing pages, product flows, checkout and analytics, so that each stage of the journey could be measured and improved together.',
    ],
    overviewSideParagraphs: [
      'We ran a full-funnel audit across ads, landing pages, checkout and analytics. Using session replay, cohort analysis and attribution modeling, we identified drop-off points and misaligned spend.',
      'We then prioritized experiments by revenue impact and implementation effort, so the changes most likely to matter went live first.',
    ],
    overviewImage: `${import.meta.env.BASE_URL}images/case-study/shoppulse-laptop.jpg`,
    overviewImageAlt: 'Analytics dashboard on a laptop',
    challengeIntro:
      'Traffic was not the problem. Turning it into revenue was. Three issues were holding growth back and making each budget decision harder than it needed to be.',
    challengePoints: [
      { title: 'Rising paid spend', text: 'Costs kept going up while revenue efficiency stayed weak, so extra budget did not bring matching returns.' },
      { title: 'Fragmented journeys', text: 'Conversion paths broke apart across devices, and buyers dropped off between discovery and checkout.' },
      { title: 'Unclear attribution', text: 'The team had no reliable view of which channels and messages drove qualified purchases.' },
    ],
    solutionIntro:
      'A connected growth system from first click to revenue, combining better pages, structured testing and clean measurement.',
    solutionSteps: [
      { title: 'Performance-focused UX', text: 'We rebuilt key landing and product flows to make the next step clear on every device.' },
      { title: 'CRO experimentation', text: 'We introduced a testing program, ranked by revenue impact and effort, to learn from real visitor behaviour.' },
      { title: 'Campaigns & attribution', text: 'We restructured paid campaigns around high-intent audiences and connected ad spend to pipeline and revenue.' },
    ],
    solutionExtra: [
      'A clean analytics and attribution setup meant that decisions were based on trusted data rather than separate reports that did not agree.',
    ],
    solutionImage: `${import.meta.env.BASE_URL}images/case-study/shoppulse-screen.jpg`,
    solutionImageAlt: 'Glass screen with rising line charts',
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
      "Vanguard's executive team was split between building a proprietary telemedicine portal and partnering with existing health networks. The uncertainty risked 18 months of burn, delayed market entry, and a product direction that didn't match clinical or regulatory realities.",
    approach:
      'We ran a focused 14-day bottleneck audit combining stakeholder interviews, clinical workflow mapping, HIPAA/compliance review, and build-vs-buy economics. Each option was scored against time-to-market, cost, operational risk, and adoption potential to give leadership a decision-ready view.',
    solution:
      'We delivered a clear go-to-market and product strategy: partner for core telehealth infrastructure, build only the differentiating patient-experience layer, and sequence delivery in phased milestones. The roadmap included vendor criteria, compliance guardrails, KPI targets, and an execution plan the board could act on immediately.',
    outcome:
      'The board reached unanimous approval in the first review. Vanguard avoided an estimated $1.2M in misdirected build spend, accelerated time to market by 18 months, and moved forward with a focused plan aligned to clinical needs and business goals.',
    techStack: ['Miro', 'Notion', 'Figma', 'Google Workspace', 'Looker Studio', 'SQL', 'Python', 'Jira'],
    quote: {
      text: "The clarity we got in two weeks saved us from a year of wandering. The strategic roadmap wasn't just a slide deck; it was our execution bible.",
      author: 'Dr. Aris Thorne',
      role: 'CEO, Vanguard Health',
    },
  },
  {
    id: 'mediconnect-ops',
    title: 'MediConnect: Clinical Workflow Automation',
    client: 'MediConnect',
    industry: 'Healthcare Operations',
    service: 'AI Automation & Intelligent Solutions',
    impactMetrics: [
      { stat: '60%', label: 'Less Manual Admin Work' },
      { stat: '2.5x', label: 'Faster Patient Intake' },
      { stat: '98%', label: 'Scheduling Accuracy' },
      { stat: '4.8/5', label: 'Staff Satisfaction Score' },
    ],
    challenge:
      "MediConnect's care coordinators handled intake, scheduling, and follow-ups across disconnected systems. Manual data entry caused appointment errors, slow patient onboarding, and staff burnout as patient volume grew.",
    approach:
      'We mapped the end-to-end patient journey with clinical and operations staff to pinpoint repetitive handoffs and failure points. We prioritized automations that were safe, auditable, and easy for staff to override, ensuring compliance and trust from day one.',
    solution:
      'We implemented an automation layer that captured intake data, validated insurance details, scheduled appointments based on availability rules, and triggered patient reminders. Integrations connected the EHR, forms, and messaging tools into one coordinated workflow with staff-facing exception queues.',
    outcome:
      'Manual admin work dropped by 60% and patient intake became 2.5x faster. Scheduling accuracy reached 98%, no-shows fell through timely reminders, and staff satisfaction rose to 4.8/5 as teams focused on patient care instead of paperwork.',
    techStack: ['Python', 'Node.js', 'React', 'PostgreSQL', 'HL7/FHIR APIs', 'Twilio', 'AWS Lambda', 'Redis'],
    quote: {
      text: 'Our coordinators got hours back every day. The workflow finally supports the way care teams actually work.',
      author: 'Priya Nandakumar',
      role: 'Operations Director, MediConnect',
    },
  },
  {
    id: 'summit-saas-platform',
    title: 'Summit SaaS: Multi-Tenant Product Launch',
    client: 'SummitHR',
    industry: 'B2B SaaS',
    service: 'Tech & Engineering',
    impactMetrics: [
      { stat: '16 Weeks', label: 'From MVP to Launch' },
      { stat: '99.95%', label: 'Platform Uptime' },
      { stat: '3x', label: 'Faster Feature Delivery' },
      { stat: 'SOC 2', label: 'Readiness Achieved' },
    ],
    challenge:
      'SummitHR needed to turn a promising HR workflow prototype into a secure, multi-tenant SaaS product. Their small team faced architecture debt, unclear tenant isolation, and pressure to launch before a key market window closed.',
    approach:
      'We ran a product-technical discovery to define the MVP scope, tenant model, and security requirements. Then we set a pragmatic architecture and delivery plan with weekly milestones, focusing on the workflows that mattered for launch while building a scalable foundation.',
    solution:
      'We delivered a multi-tenant SaaS platform with role-based access, tenant-isolated data, subscription billing, and an admin console. A modular React/Node architecture, CI/CD pipeline, and observability stack enabled safe, frequent releases and SOC 2-ready operational controls.',
    outcome:
      'SummitHR launched in 16 weeks with 99.95% uptime and a secure foundation for growth. Feature delivery became 3x faster, onboarding new customers was streamlined, and the company hit its market window with a product ready to scale.',
    techStack: ['React', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'AWS', 'Docker', 'GitHub Actions', 'Stripe'],
    quote: {
      text: 'Nexora helped us launch like a real product company, not a prototype team. We shipped on time and with confidence.',
      author: 'Daniel Kim',
      role: 'Co-Founder & CEO, SummitHR',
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


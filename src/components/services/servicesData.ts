import type { PracticeKey, PracticeOption } from './types';

export const practiceOptions: PracticeOption[] = [
  { key: 'engineering', title: 'Slow releases or fragile code', description: 'Deploys are risky and the same bugs keep coming back', startWith: 'Tech & Custom Software Engineering', recommendation: 'Begin with a targeted tech audit: architecture, release pipeline and a prioritized fix list, with clear build-versus-buy options.', cardId: 'practice-engineering' },
  { key: 'ai', title: 'Heavy manual admin, inbox triage or document entry', description: 'Skilled people spend their day on repeatable tasks', startWith: 'AI Automation & Intelligent Solutions', recommendation: 'Begin with a workflow mapping sprint: find the repeatable tasks, rank them by time cost and pick the first one to automate.', cardId: 'practice-ai' },
  { key: 'growth', title: "Traffic that isn't converting", description: 'Campaign ROI is unclear and attribution is patchy', startWith: 'Digital Growth & Experience', recommendation: 'Begin with a funnel and attribution audit: see where visitors drop off and which channels actually bring revenue.', cardId: 'practice-growth' },
  { key: 'consulting', title: 'Unclear priorities, pricing or scaling plan', description: 'More ideas than capacity and no agreed order', startWith: 'Business & Growth Consulting', recommendation: 'Begin with a 90-day scaling roadmap: agree priorities, pricing and the order of work.', cardId: 'practice-consulting' },
];

export const tickerItems = ['Pricing & packaging','Tech consulting & audit','Custom software','AI agents','Process automation','Technical SEO','Performance marketing','Conversion optimization'];

export const subNav = [
  { label: 'Explore services', id: 'explore-services' },
  { label: 'Why Nexora', id: 'why-nexora' },
  { label: 'How we work', id: 'how-we-work' },
  { label: 'Results', id: 'results' },
  { label: 'FAQ', id: 'faq' },
];

export const stats = [
  { value: '99.9%', label: 'SLA on supported cloud systems' },
  { value: '14 days', label: 'from first call to a scoped diagnostic' },
  { value: '[X]+', label: '[projects delivered across the four practices]' },
  { value: '[X] yrs', label: '[years delivering for enterprise teams]' },
];

export const whyItems = [
  { eyebrow: 'ONE TEAM', title: 'Every discipline on a single plan', text: "Engineering, AI, growth and strategy share one roadmap, so work in one area doesn't stall another." },
  { eyebrow: 'YOUR SCOPE', title: 'Hire one capability or several', text: 'Start with a 14-day diagnostic or a single project, and expand only when it has earned the next step.' },
  { eyebrow: 'MEASURED', title: 'Each engagement has a number to move', text: 'We agree the metric up front and report against it, so results are not a matter of opinion.' },
];

export const industries = [
  { title: 'E-commerce & retail', bullets: ['Custom storefronts & marketplaces','Conversion & retention programs'], image: '/images/ecomeerce-iamge.jpg' },
  { title: 'Financial services', bullets: ['Document & KYC automation','Audited AI rollout'], image: '/images/financial-iamge.jpg' },
  { title: 'Healthcare & life sciences', bullets: ['Intake & records automation','Compliance-ready reporting'], image: '/images/healthcare-iamge.jpg' },
  { title: 'Logistics & supply chain', bullets: ['Workflow & SLA automation','Operations dashboards'], image: '/images/logistics-image.jpg' },
  { title: 'Manufacturing', bullets: ['ERP & shop-floor integrations','Anomaly alerts & reporting'], image: '/images/manufacturing-image.jpg' },
  { title: 'Education & EdTech', bullets: ['Learning platforms & portals','Student workflow automation'], image: '/images/743656957260053118.jpg' },
];

export const formats = [
  { name: 'Strategic Audits & Scoping', tag: '14-DAY DIAGNOSTIC', get: ['Architecture & tech review','Prioritized action roadmap','Clear build-vs-buy options'], forYou: ['You know something is wrong but not what.','You need a recommendation before committing budget.'], runs: 'Fixed 14 days' },
  { name: 'Project-Based Delivery', tag: 'MILESTONE BILLING', get: ['Fixed milestone schedule','Dedicated product & tech lead','Production QA & launch handoff'], forYou: ['The scope is clear and has an end date.','You want to pay against milestones.'], runs: 'Milestone by milestone' },
  { name: 'Dedicated Teams', tag: 'EMBEDDED CAPACITY', get: ['Senior cross-functional pods','Daily Slack & sprint integration','Flexible scaling by phase'], forYou: ['You need capacity that works like your own team.','Your roadmap is longer than your headcount.'], runs: 'Inside your sprints' },
  { name: 'Growth & Engineering Retainers', tag: 'ONGOING MOMENTUM', get: ['Priority SLA response','Monthly CRO & KPI reviews','Continuous feature & AI iterations'], forYou: ['The product is live and keeps needing attention.','You want steady improvement, not another project.'], runs: 'Monthly hours' },
];

export const faqs = [
  {
    q: 'Can we engage you for one service area instead of all four?',
    a: 'Yes. Each practice—Tech & Engineering, AI Automation, Digital Growth, or Business Consulting—can be engaged independently or combined when your goals span multiple disciplines.',
  },
  {
    q: "How do we know which service to start with if we aren't sure?",
    a: 'Book a strategy call and share your current bottlenecks. We will audit where growth or operations are slowing down and recommend the highest-impact starting point.',
  },
  {
    q: 'Can we start with a small scope and expand into other practices later?',
    a: 'Yes. Many clients begin with a focused 14-day diagnostic or a single priority build, then add AI automation, engineering, or growth retainers once the first milestone proves value.',
  },
  {
    q: 'How do your different teams avoid handoff gaps between strategy and build?',
    a: 'Strategists, engineers, AI specialists, and growth leads work from one shared roadmap and sprint cadence, so technical decisions and marketing execution stay aligned.',
  },
  {
    q: 'What does day-to-day collaboration and ownership look like?',
    a: 'You work with a dedicated project lead and senior specialists with transparent weekly updates, and you retain 100% ownership of your code, data, and ad accounts.',
  },
];

export const platforms = ['Cloud & DevOps','Google Ads','LinkedIn Ads','Meta Ads','GA4','HubSpot'];

export const practiceCards: Array<{
  key: PracticeKey;
  id: string;
  wide: boolean;
  tone: 'ink' | 'mint' | 'teal' | 'soft';
  label: string;
  title: string;
  tagline: string;
  bullets: string[];
  firstStep: string;
  cta: string;
  page: 'tech-engineering' | 'ai-automation' | 'digital-growth' | 'business-growth-consulting';
}> = [
  { key:'engineering', id:'practice-engineering', wide:true, tone:'ink', label:'ENGINEERING & SYSTEMS', title:'Tech & Custom Software Engineering', tagline:'Ship dependable software without the rewrite risk.', bullets:['Web applications & corporate websites','eCommerce & custom marketplaces','CRM, ERP & internal business systems','AI-led engineering products','API & legacy stack modernization','Cloud, DevOps & 99.9% SLA support'], firstStep:'Targeted tech audit', cta:'Explore engineering', page:'tech-engineering' },
  { key:'ai', id:'practice-ai', wide:false, tone:'mint', label:'AUTOMATION & AI AGENTS', title:'AI Automation & Intelligent Solutions', tagline:"Take repeatable work off your team's plate.", bullets:['End-to-end operational process automation','Web & WhatsApp customer AI agents','Intelligent document & data processing','Internal AI knowledge search & copilots','Smart reporting, anomaly & SLA alerts','Safe, audited enterprise AI rollout'], firstStep:'Workflow mapping sprint', cta:'Explore AI automation', page:'ai-automation' },
  { key:'growth', id:'practice-growth', wide:false, tone:'teal', label:'DEMAND & CONVERSION', title:'Digital Growth & Experience', tagline:'Turn traffic into pipeline you can measure.', bullets:['Technical SEO & search architecture','Performance marketing (Google, LinkedIn, Meta)','Conversion rate optimization (CRO)','GA4, HubSpot & revenue attribution','High-intent landing pages & funnels','Lifecycle & CRM nurture automation'], firstStep:'Funnel & attribution audit', cta:'Explore digital growth', page:'digital-growth' },
  { key:'consulting', id:'practice-consulting', wide:true, tone:'soft', label:'STRATEGY & ROADMAPS', title:'Business & Growth Consulting', tagline:'Decide what to do first, and price it right.', bullets:['Growth strategy & 90-day scaling roadmaps','Operational & workflow bottleneck audits','Go-to-market & offer packaging strategy','Pricing & unit economics modeling','Build-vs-buy & stack advisory','KPI frameworks & executive alignment'], firstStep:'90-day scaling roadmap', cta:'Explore consulting', page:'business-growth-consulting' },
];


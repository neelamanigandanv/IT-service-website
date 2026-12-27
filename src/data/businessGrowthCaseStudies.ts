export type BGCaseStudy = {
  slug: 'freshroute' | 'leadline' | 'clearplan' | 'oneclinic';
  name: string;
  image: string;
  imageAlt: string;
  title: string;
  intro: string;
  highlights: { label: string; value: string }[];
  client: string;
  industry: string;
  services: string;
  challenge: string;
  approach: string;
  solution: string;
  results: string;
  beforeAfter: { before: string; after: string }[];
  takeaway: string;
  nextSteps: string;
};

const base = import.meta.env.BASE_URL;

export const businessGrowthCaseStudies: BGCaseStudy[] = [
  {
    slug: 'freshroute',
    name: 'FreshRoute',
    image: `${base}images/business-case-2.jpg`,
    imageAlt: 'B2B sales team reviewing enquiries',
    title: 'Taking a regional food brand into new cities',
    intro:
      'A food brand with loyal local buyers wanted a clear, low-risk way to grow beyond its home market.',
    highlights: [
      { value: 'Phased', label: 'launch plan' },
      { value: 'Shortlisted', label: 'priority cities' },
    ],
    client: 'Regional food brand',
    industry: 'Food & Beverage',
    services: 'Market research, Go-to-market planning',
    challenge:
      "The brand sold well at home but had no method for choosing its next city. Distributor offers arrived at random, and the team couldn't compare them.",
    approach:
      'We listed candidate cities, then compared demand, competition, distributor reach and delivery cost. Product samples and buyer feedback shaped the positioning.',
    solution:
      'A city scorecard and a launch plan in stages: test one city, learn, then expand. Each stage had an owner and a decision point.',
    results:
      'The team gained a shared way to compare cities and a clear order of launch, so expansion decisions no longer depend on guesswork.',
    beforeAfter: [
      { before: 'Ad hoc offers', after: 'Scored shortlist' },
      { before: 'One big launch', after: 'Staged rollout' },
      { before: 'Unclear ownership', after: 'Named owners' },
    ],
    takeaway: 'Test in one market before spending across many.',
    nextSteps: 'Review the pilot city, update the scorecard and choose the next.',
  },
  {
    slug: 'leadline',
    name: 'LeadLine',
    image: `${base}images/business-case-1.jpg`,
    imageAlt: 'Fresh food brand produce display',
    title: "Rebuilding a B2B supplier's sales process",
    intro: 'A growing supplier needed every enquiry to have an owner and a next step.',
    highlights: [
      { value: 'Defined', label: 'sales stages' },
      { value: 'Owned', label: 'follow-ups' },
    ],
    client: 'B2B supplier',
    industry: 'Industrial supply',
    services: 'Process design, Sales enablement',
    challenge:
      'Leads passed between marketing and sales through chats and spreadsheets. Some were answered twice, others not at all.',
    approach:
      'We interviewed both teams, traced recent enquiries and mapped where each one stalled.',
    solution:
      'One pipeline with clear stages, entry rules, owners, follow-up reminders and a weekly review.',
    results:
      "The team can see each enquiry's status and who acts next, and managers can spot stalled deals early.",
    beforeAfter: [
      { before: 'Scattered lists', after: 'One pipeline' },
      { before: 'Memory-based follow-up', after: 'Reminders' },
      { before: 'Unclear handover', after: 'Agreed rules' },
    ],
    takeaway: 'A lead without an owner is easily lost.',
    nextSteps: 'Refine stages after the first month and add reporting.',
  },
  {
    slug: 'clearplan',
    name: 'ClearPlan',
    image: `${base}images/business-case-3.jpg`,
    imageAlt: 'Software pricing plans on a screen',
    title: "Simplifying a software company's pricing",
    intro:
      'Buyers struggled to choose a plan, so the company set out to make the choice obvious.',
    highlights: [
      { value: 'Simpler', label: 'packages' },
      { value: 'Clearer', label: 'sales conversations' },
    ],
    client: 'Software company',
    industry: 'SaaS',
    services: 'Pricing strategy, Customer research',
    challenge:
      'Plans overlapped, feature names were confusing and sales calls went on explaining the price list.',
    approach:
      'We spoke with customers and sales staff, reviewed how features were used and compared the market.',
    solution:
      'Fewer packages built around buyer needs, plain-language feature names and a clear upgrade path.',
    results:
      'Buyers can compare options more easily, and sales can recommend a plan with a simple explanation.',
    beforeAfter: [
      { before: 'Overlapping plans', after: 'Distinct packages' },
      { before: 'Internal jargon', after: 'Plain language' },
      { before: 'Custom answers', after: 'One pricing guide' },
    ],
    takeaway: "Package around the buyer's need, not the feature list.",
    nextSteps: 'Trial the new page, gather feedback and adjust.',
  },
  {
    slug: 'oneclinic',
    name: 'OneClinic',
    image: `${base}images/business-case-4`,
    imageAlt: 'Clinic team coordinating operations',
    title: 'One operating plan for a clinic group',
    intro: 'Several branches needed to work and report in the same way.',
    highlights: [
      { value: 'Shared', label: 'playbook' },
      { value: 'Consistent', label: 'reporting' },
    ],
    client: 'Clinic group',
    industry: 'Healthcare',
    services: 'Operations consulting, Roadmapping',
    challenge:
      "Each branch had its own routines for bookings, front desk and reporting, so leaders couldn't compare them fairly.",
    approach:
      'We visited branches, documented current routines and agreed with managers which practices to keep.',
    solution:
      'A shared operating playbook, common measures and a phased roadmap with a lead at each branch.',
    results:
      'Branches have one reference for daily work, and leadership has a consistent view across locations.',
    beforeAfter: [
      { before: 'Branch-by-branch habits', after: 'One playbook' },
      { before: 'Mixed reports', after: 'Common measures' },
      { before: 'Informal plans', after: 'Phased roadmap' },
    ],
    takeaway: 'Involve branch managers before standardising their work.',
    nextSteps: 'Train teams, review monthly and improve the playbook.',
  },
];

export function getBusinessGrowthCaseStudy(slug: string | null | undefined) {
  return businessGrowthCaseStudies.find((c) => c.slug === slug);
}

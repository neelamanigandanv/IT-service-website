export type BlockType =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "quote"; text: string; by?: string }
  | { type: "images"; items: { src: string; alt: string }[] };

export interface PostSection {
  id: string;
  heading: string;
  blocks: BlockType[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  category:
    | "Business Growth & Consulting"
    | "Tech & Engineering"
    | "AI Automation & Intelligent Solutions"
    | "Digital Growth & Experience";
  readTime: string;
  date: string; // ISO date
  image: string;
  imageAlt: string;
  author: { name: string; bio: string };
  intro: string;
  sections: PostSection[];
  takeaways: string[];
  cta: { text: string; button: string };
  sidebarNote?: string;
  talkLinkLabel?: string;
}

const author = {
  name: "Nexora Team",
  bio: "Written by the Nexora team of consultants, engineers and growth specialists who help businesses scale with technology.",
};

const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

export const posts: BlogPost[] = [
  {
    slug: "operational-bottleneck-signs-and-fixes",
    title: "5 Signs Your Business Has an Operational Bottleneck (and How to Fix It)",
    excerpt:
      "Missed deadlines, overloaded managers and slow handoffs point to a hidden bottleneck. Learn the five warning signs and how to fix them.",
    metaDescription:
      "Missed deadlines, overloaded managers and slow handoffs point to a hidden bottleneck. Learn the five warning signs and how to fix them.",
    category: "Business Growth & Consulting",
    readTime: "6 min read",
    date: "2026-12-18",
    image: img("Glass%20Funnel%20Operational%20Bottleneck.png"),
    imageAlt: "Glass funnel operational bottleneck illustration",
    author,
    intro:
      "Growth feels great until the business starts to strain. Orders pile up, customers wait and your best people burn out. Usually the cause is not a lack of effort but one stage in your process that cannot keep up. Here is how to spot it and what to do next.",
    sections: [
      {
        id: "what-is-a-bottleneck",
        heading: "What is an operational bottleneck?",
        blocks: [
          {
            type: "p",
            text: "A bottleneck is the single step that limits how much your whole business can deliver. Like a narrow neck on a bottle, everything before it queues up and everything after it sits idle. Fixing any other step will not speed things up.",
          },
        ],
      },
      {
        id: "five-warning-signs",
        heading: "Five warning signs",
        blocks: [
          {
            type: "ol",
            items: [
              "Work piles up in one place. A queue of approvals, quotes or tickets keeps growing at the same stage.",
              "Key people are overloaded. One or two team members are involved in every decision.",
              "Delivery times keep slipping. Projects take longer even though headcount has grown.",
              "Customers chase for updates. If clients have to ask where things stand, your handoffs are broken.",
              "Growth raises costs faster than revenue. More sales mean more firefighting, not more profit.",
            ],
          },
        ],
      },
      {
        id: "find-the-real-cause",
        heading: "How to find the real cause",
        blocks: [
          {
            type: "ul",
            items: [
              "Map the journey from enquiry to delivery, step by step",
              "Measure the waiting time at each step, not only the working time",
              "Interview the people who do the work, not only managers",
              "Look for repeated manual tasks that software could handle",
            ],
          },
        ],
      },
      {
        id: "how-to-fix-it",
        heading: "How to fix it",
        blocks: [
          {
            type: "p",
            text: "Start by removing unnecessary steps, then simplify approvals, then automate repetitive work. Only add people or tools once the process itself is sound. Measure the result after four weeks to confirm the queue has shrunk.",
          },
        ],
      },
    ],
    takeaways: [
      "One slow step limits your entire business",
      "Measure waiting time, not just effort",
      "Fix the process before adding headcount or tools",
    ],
    cta: {
      text: "Want a clear picture of what is slowing you down? Book a free operational bottleneck audit with our consulting team.",
      button: "Book a free audit",
    },
    sidebarNote: "We help companies find the bottlenecks holding back growth and build practical plans to remove them.",
    talkLinkLabel: "Talk to Nexora about your bottleneck",
  },
  {
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom Software vs Off-the-Shelf: How to Choose the Right Fit",
    excerpt:
      "Compare cost, speed, flexibility and risk of custom software versus off-the-shelf tools, and learn which one suits your business.",
    metaDescription:
      "Compare cost, speed, flexibility and risk of custom software versus off-the-shelf tools, and learn which one suits your business.",
    category: "Tech & Engineering",
    readTime: "7 min read",
    date: "2026-12-16",
    image: img("From%20search%20to%20booked%20call-2.png"),
    imageAlt: "From search to booked call illustration",
    author,
    intro:
      "Every growing business hits the same question: do we buy a ready-made tool or build our own? Both can be the right answer. The key is knowing what each really costs and where each one breaks down.",
    sections: [
      {
        id: "when-off-the-shelf-works",
        heading: "When off-the-shelf software works",
        blocks: [
          {
            type: "p",
            text: "Ready-made tools are quick to start, cheaper upfront and maintained by the vendor. They suit standard needs such as accounting, email or basic CRM, where your process looks like everyone else's.",
          },
        ],
      },
      {
        id: "when-custom-wins",
        heading: "When custom software wins",
        blocks: [
          {
            type: "ul",
            items: [
              "Your process is a competitive advantage and cannot be squeezed into a template",
              "You are stitching together five tools with spreadsheets and manual copying",
              "You need to integrate with legacy systems or unusual partners",
              "Per-user licence fees will grow faster than the cost of owning your own tool",
              "You want full control over data, security and roadmap",
            ],
          },
        ],
      },
      {
        id: "side-by-side-comparison",
        heading: "Side-by-side comparison",
        blocks: [
          {
            type: "table",
            headers: ["Factor", "Off-the-shelf", "Custom software"],
            rows: [
              ["Upfront cost", "Low", "Higher"],
              ["Time to launch", "Days to weeks", "Weeks to months"],
              ["Fit to your process", "Partial", "Exact"],
              ["Long-term cost", "Grows with users", "Mostly maintenance"],
              ["Flexibility", "Limited to vendor roadmap", "Change anything"],
              ["Ownership", "Vendor-controlled", "You own the code"],
            ],
          },
        ],
      },
      {
        id: "a-hybrid-path",
        heading: "A hybrid path often works best",
        blocks: [
          {
            type: "p",
            text: "Many businesses buy standard tools for standard needs and build custom layers only where it matters, such as a customer portal, a workflow engine or an integration hub. Start small with a focused first version, then grow it.",
          },
        ],
      },
      {
        id: "questions-to-ask",
        heading: "Questions to ask before you decide",
        blocks: [
          {
            type: "ol",
            items: [
              "Will this tool touch customers or core revenue?",
              "How many workarounds do we use today?",
              "What will licences cost in three years?",
              "Who will maintain it after launch?",
            ],
          },
        ],
      },
    ],
    takeaways: [
      "Buy for common needs, build for what sets you apart",
      "Compare three-year cost, not just the launch price",
      "Start with a small first version to reduce risk",
    ],
    cta: {
      text: "Weighing build versus buy? Our engineers will review your requirements and give you an honest recommendation.",
      button: "Talk to an engineer",
    },
  },
  {
    slug: "what-99-99-uptime-really-means",
    title: "What 99.99% Uptime Really Means for Your Business",
    excerpt:
      "99.99% uptime sounds perfect, but what does it mean in minutes of downtime and how do you actually achieve it? A plain-English guide.",
    metaDescription:
      "99.99% uptime sounds perfect, but what does it mean in minutes of downtime and how do you actually achieve it? A plain-English guide.",
    category: "Tech & Engineering",
    readTime: "6 min read",
    date: "2026-12-14",
    image: img("Reliable%20Server%20Uptime-4.png"),
    imageAlt: "Reliable server uptime illustration",
    author,
    intro:
      "Every provider promises high uptime. But the difference between 99% and 99.99% is huge, and it is not achieved by luck. This guide explains the numbers and what it takes to build systems that stay online.",
    sections: [
      {
        id: "what-the-percentages-mean",
        heading: "What the percentages mean",
        blocks: [
          {
            type: "table",
            headers: ["Uptime", "Downtime per year", "Downtime per month"],
            rows: [
              ["99%", "about 3.65 days", "about 7.3 hours"],
              ["99.9%", "about 8.8 hours", "about 43.8 minutes"],
              ["99.99%", "about 52.6 minutes", "about 4.4 minutes"],
            ],
          },
          {
            type: "p",
            text: "For an online store or a customer-facing app, even an hour of downtime can mean lost sales and lost trust.",
          },
        ],
      },
      {
        id: "what-it-takes",
        heading: "What it takes to reach 99.99%",
        blocks: [
          {
            type: "ol",
            items: [
              "No single point of failure. Run servers, databases and networks in more than one zone so one failure does not take you down.",
              "Automatic failover. Traffic shifts to healthy systems within seconds, without anyone waking up.",
              "Load balancing and auto-scaling. Traffic spikes are absorbed instead of crashing the app.",
              "Continuous monitoring and alerting. Problems are detected and fixed before users notice.",
              "Safe deployments. Gradual releases and instant rollback limit the damage of a bad update.",
              "Tested backups and recovery. A backup you have never restored is only a hope.",
            ],
          },
        ],
      },
      {
        id: "modernising-legacy-systems",
        heading: "Modernising legacy systems",
        blocks: [
          {
            type: "p",
            text: "Old, monolithic applications are a common cause of downtime. Moving to the cloud, breaking large apps into smaller services and automating infrastructure make systems easier to scale and easier to fix.",
          },
        ],
      },
      {
        id: "is-it-right-for-everyone",
        heading: "Is 99.99% right for everyone?",
        blocks: [
          {
            type: "p",
            text: "Not always. Each extra nine adds cost. Decide based on what an hour of downtime really costs your business, then design to that target.",
          },
        ],
      },
    ],
    takeaways: [
      "99.99% allows under an hour of downtime a year",
      "Reliability comes from design, monitoring and testing",
      "Match the uptime target to the cost of downtime",
    ],
    cta: {
      text: "Want a reliable, scalable platform? Talk to our engineering team about a cloud modernisation plan.",
      button: "Plan my modernisation",
    },
  },
  {
    slug: "rag-copilots-explained",
    title: "RAG Copilots Explained: An AI Assistant That Knows Your Business",
    excerpt:
      "What is a RAG copilot? Learn how an AI assistant can answer questions from your own documents securely and accurately.",
    metaDescription:
      "What is a RAG copilot? Learn how an AI assistant can answer questions from your own documents securely and accurately.",
    category: "AI Automation & Intelligent Solutions",
    readTime: "6 min read",
    date: "2026-12-12",
    image: img("Secure%20AI%20document%20assistant-3.png"),
    imageAlt: "Secure AI document assistant illustration",
    author,
    intro:
      "General AI chatbots know a lot about the world and nothing about your company. A RAG copilot fixes that. It answers questions using your own policies, contracts, manuals and data, and shows where each answer came from.",
    sections: [
      {
        id: "what-does-rag-mean",
        heading: "What does RAG mean?",
        blocks: [
          {
            type: "p",
            text: "RAG stands for retrieval-augmented generation. In plain terms, the system first searches your approved documents for the most relevant passages, then uses AI to write a clear answer based only on what it found. This keeps answers grounded and reduces made-up responses.",
          },
        ],
      },
      {
        id: "how-it-works",
        heading: "How a RAG copilot works",
        blocks: [
          {
            type: "ol",
            items: [
              "Connect your sources. Drives, wikis, PDFs, emails, CRM or ticket history.",
              "Index the content. Documents are split and stored so they can be searched by meaning, not just keywords.",
              "Ask a question. A user types a question in plain language.",
              "Retrieve and answer. The system finds the best passages and drafts an answer with links to its sources.",
            ],
          },
        ],
      },
      {
        id: "where-teams-use-it",
        heading: "Where teams use it",
        blocks: [
          {
            type: "ul",
            items: [
              "Support: agents get instant, accurate answers from product manuals",
              "Sales: quick access to case studies, pricing rules and proposal text",
              "HR and operations: staff ask about policies instead of emailing HR",
              "Legal and finance: search contracts and reports in seconds",
              "Onboarding: new hires learn faster with a guide that knows the company",
            ],
          },
        ],
      },
      {
        id: "built-to-keep-data-private",
        heading: "Built to keep your data private",
        blocks: [
          {
            type: "p",
            text: "A good copilot respects permissions: people only see answers drawn from documents they are allowed to access. It runs in a private environment, keeps logs of activity and does not send your confidential content to train public models.",
          },
        ],
      },
      {
        id: "what-makes-it-trustworthy",
        heading: "What makes a copilot trustworthy",
        blocks: [
          {
            type: "ul",
            items: [
              "Every answer cites its sources",
              "It says so when it does not know",
              "Content stays up to date through automatic syncing",
              "Quality is tested on real questions before launch",
            ],
          },
        ],
      },
    ],
    takeaways: [
      "RAG grounds AI answers in your own documents",
      "Source citations and permissions make it safe to use",
      "Start with one team and one knowledge base",
    ],
    cta: {
      text: "Curious what a copilot could do with your documents? Request a short demo with our AI team.",
      button: "Request a demo",
    },
  },
  {
    slug: "high-intent-seo-guide",
    title: "High-Intent SEO: How to Attract Visitors Who Are Ready to Buy",
    excerpt:
      "Traffic is not enough. Learn how high-intent SEO brings in visitors who are ready to enquire or buy, with a practical step-by-step approach.",
    metaDescription:
      "Traffic is not enough. Learn how high-intent SEO brings in visitors who are ready to enquire or buy, with a practical step-by-step approach.",
    category: "Digital Growth & Experience",
    readTime: "7 min read",
    date: "2026-12-10",
    image: img("Glassmorphic%20SEO%20Search%20Dashboard.png"),
    imageAlt: "Glassmorphic SEO search dashboard illustration",
    author,
    intro:
      "Ten thousand visitors who never buy are worth less than a hundred who do. High-intent SEO focuses on the searches people make when they are close to a decision, so your website brings in enquiries, not just page views.",
    sections: [
      {
        id: "what-is-search-intent",
        heading: "What is search intent?",
        blocks: [
          {
            type: "p",
            text: "Every search has a purpose. Some people want to learn, some want to compare, and some are ready to act.",
          },
          {
            type: "table",
            headers: ["Intent", "Example search", "Value"],
            rows: [
              ["Informational", "what is cloud migration", "Builds awareness"],
              ["Comparison", "custom software vs off-the-shelf", "Builds trust"],
              ["Transactional", "hire software development company", "Drives enquiries"],
            ],
          },
          {
            type: "p",
            text: "High-intent SEO puts most of its effort into the second and third rows.",
          },
        ],
      },
      {
        id: "five-steps",
        heading: "Five steps to win high-intent searches",
        blocks: [
          {
            type: "ol",
            items: [
              "Research buyer keywords. Look for phrases with words like pricing, company, services, agency, near me or best.",
              "Build focused service pages. One page per service, with clear benefits, proof and a strong call to action.",
              "Create comparison and decision content. Blog posts that answer the questions buyers ask right before they contact you.",
              "Fix technical basics. Fast loading, mobile-friendly design, clean structure and secure pages.",
              "Earn trust signals. Case studies, client logos, reviews and expert authorship.",
            ],
          },
        ],
      },
      {
        id: "connect-content-to-conversion",
        heading: "Connect content to conversion",
        blocks: [
          {
            type: "p",
            text: "Ranking is only half the job. Every page should lead somewhere: a clear button, a short form and a message that matches what the visitor searched for. Test headlines and layouts to improve results over time.",
          },
        ],
      },
      {
        id: "measuring-what-matters",
        heading: "Measuring what matters",
        blocks: [
          {
            type: "ul",
            items: [
              "Enquiries and booked calls, not only visits",
              "Rankings for buyer keywords",
              "Conversion rate by page",
              "Revenue or pipeline linked to organic search",
            ],
          },
        ],
      },
    ],
    takeaways: [
      "Target searches that show buying intent",
      "Strong service pages and decision content convert best",
      "Measure enquiries, not just traffic",
    ],
    cta: {
      text: "Want traffic that turns into customers? Ask our growth team for a free SEO opportunity review.",
      button: "Get a free SEO review",
    },
  },
  {
    slug: "performance-paid-ads-stop-wasting-budget",
    title: "Performance Paid Ads: 7 Ways to Stop Wasting Your Ad Budget",
    excerpt:
      "Spending on ads but not getting leads? These seven fixes help you cut wasted spend and improve return on every campaign.",
    metaDescription:
      "Spending on ads but not getting leads? These seven fixes help you cut wasted spend and improve return on every campaign.",
    category: "Digital Growth & Experience",
    readTime: "6 min read",
    date: "2026-12-08",
    image: img("Teal%20Conversion%20Funnel%20with%20Gold%20Coins-6.png"),
    imageAlt: "Teal conversion funnel with gold coins illustration",
    author,
    intro:
      "Paid ads can bring fast results, but they can also burn through a budget with little to show. The difference is rarely the platform. It is usually targeting, tracking and the page people land on. Here are seven ways to make every rupee or dollar work harder.",
    sections: [
      {
        id: "seven-ways",
        heading: "Seven ways to improve your ad performance",
        blocks: [
          {
            type: "ol",
            items: [
              "Set one clear goal per campaign. Leads, sales or calls, not vague awareness.",
              "Track conversions properly. Install conversion tracking and check it works, so decisions are based on real results.",
              "Target by intent, not just interest. Search ads and retargeting reach people already looking for a solution.",
              "Use negative keywords. Block irrelevant searches that waste clicks.",
              "Match the ad to the landing page. The headline people click should be the headline they see.",
              "Test creatives regularly. Try different headlines, images and offers, and keep what wins.",
              "Review budget weekly. Move spend from weak campaigns to strong ones.",
            ],
          },
        ],
      },
      {
        id: "landing-page-matters",
        heading: "The landing page matters as much as the ad",
        blocks: [
          {
            type: "p",
            text: "A good ad sent to a slow, confusing page will still lose the visitor. Keep the page fast, the message clear, the form short and the call to action visible without scrolling.",
          },
        ],
      },
      {
        id: "numbers-to-watch",
        heading: "Numbers to watch",
        blocks: [
          {
            type: "ul",
            items: [
              "Cost per lead or cost per acquisition",
              "Conversion rate on the landing page",
              "Return on ad spend",
              "Lead quality, not only lead volume",
            ],
          },
        ],
      },
      {
        id: "ads-and-seo-together",
        heading: "How paid ads and SEO work together",
        blocks: [
          {
            type: "p",
            text: "Paid ads give you quick data on which keywords and messages convert. SEO then builds lasting traffic on the winners. Together they lower your cost of getting customers over time.",
          },
        ],
      },
    ],
    takeaways: [
      "Clear goals and accurate tracking come first",
      "Landing page quality decides whether clicks convert",
      "Review and reallocate budget every week",
    ],
    cta: {
      text: "Not sure where your ad budget is going? Get a free campaign audit from our performance marketing team.",
      button: "Get a free ad audit",
    },
  },
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(slug);
  const all = getAllPosts().filter((p) => p.slug !== slug);
  if (!current) return all.slice(0, limit);
  const same = all.filter((p) => p.category === current.category);
  const rest = all.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}

export function formatPostDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}





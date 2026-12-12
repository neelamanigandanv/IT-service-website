import { useState } from 'react';
import { Icon } from '../components/icons';
import { PageId, BlogPost } from '../types';
import { blogPosts } from '../data/content';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onBookCall: () => void;
}

export function BlogPage({ onNavigate, onBookCall }: PageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const categories = [
    'All',
    'AI & Automation',
    'Tech & Engineering',
    'Digital Growth',
    'Strategy & Consulting',
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-ivory text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#d6c6aa] bg-[linear-gradient(115deg,#fffaf0_5%,#f4e1c1_100%)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              NEXORA INSIGHTS & ENGINEERING MEMOS
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl">
              Pragmatic Thinking on <span className="text-accent">AI, Architecture & Scale.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              Field notes, architecture teardowns, and empirical benchmarks straight from the engineers and growth leads delivering production systems.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="border-b border-line bg-canvas/60 py-6">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-accent text-white shadow-sm'
                    : 'border border-line bg-ivory text-muted hover:border-accent hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-line bg-ivory px-3.5 py-2 text-xs text-ink placeholder:text-muted outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-muted hover:text-ink"
              >
                <Icon name="close" className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Article List */}
      <section className="mx-auto max-w-[1320px] px-6 py-16 lg:px-12">
        <div className="grid gap-8 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-canvas/40 p-8 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted">{post.readTime}</span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold text-ink group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>

                {/* Key takeaways */}
                <div className="mt-6 rounded-xl border border-line bg-ivory p-4">
                  <p className="text-[11px] font-mono uppercase text-accent font-semibold mb-2">
                    KEY TAKEAWAYS
                  </p>
                  <ul className="space-y-1.5">
                    {post.takeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-ink">
                        <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-line pt-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-bold text-sand">
                    {post.author.avatar}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">{post.author.name}</p>
                    <p className="text-[11px] text-muted">{post.author.role}</p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveArticle(post)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#006969]"
                >
                  Read Article
                  <Icon name="arrow" className="h-3 w-3" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-muted">No articles matched your criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-semibold text-accent hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-[panel-in_200ms_ease-out]"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-ivory p-6 md:p-10 shadow-2xl">
            <button
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute right-6 top-6 text-muted hover:text-ink"
            >
              <Icon name="close" className="h-6 w-6" />
            </button>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                {activeArticle.category}
              </span>
              <span className="text-xs text-muted">· {activeArticle.readTime}</span>
              <span className="text-xs text-muted">· {activeArticle.date}</span>
            </div>

            <h2 className="mt-4 font-heading text-3xl font-bold text-ink md:text-4xl">
              {activeArticle.title}
            </h2>

            <div className="mt-6 flex items-center gap-3 border-y border-line py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-xs font-bold text-sand">
                {activeArticle.author.avatar}
              </span>
              <div>
                <p className="text-xs font-semibold text-ink">{activeArticle.author.name}</p>
                <p className="text-[11px] text-muted">{activeArticle.author.role}</p>
              </div>
            </div>

            {/* Content paragraphs */}
            <div className="mt-8 space-y-5 text-sm leading-relaxed text-ink/90">
              {activeArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Key takeaways box */}
            <div className="mt-8 rounded-2xl border border-line bg-sage/60 p-6">
              <h4 className="font-heading font-semibold text-base text-ink mb-3">
                Strategic Summary:
              </h4>
              <ul className="space-y-2">
                {activeArticle.takeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-ink font-medium">
                    <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex justify-between items-center border-t border-line pt-6">
              <button
                onClick={() => setActiveArticle(null)}
                className="text-xs font-semibold text-muted hover:text-ink"
              >
                Back to all articles
              </button>
              <button
                onClick={() => {
                  setActiveArticle(null);
                  onBookCall();
                }}
                className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#006969]"
              >
                Discuss This Architecture With Our Team
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Footer */}
      <section className="bg-sand py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h3 className="font-heading text-3xl font-bold text-ink">
            Want to apply these insights to your systems?
          </h3>
          <p className="mt-3 text-sm text-muted">
            Book a strategy discussion with the authors and architects of our engineering memos.
          </p>
          <button
            onClick={onBookCall}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#006969]"
          >
            Schedule Discussion Call
            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
          </button>
        </div>
      </section>
    </div>
  );
}

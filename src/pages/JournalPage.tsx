import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  getArticleBySlug,
  type JournalCategory,
} from '../data/journal';
import type { PageRoute } from '../data/siteConfig';
import { BottleVisual } from '../components/BottleVisual';

interface JournalPageProps {
  articleSlug?: string;
  onNavigate: (route: PageRoute) => void;
}

export function JournalPage({ articleSlug, onNavigate }: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalCategory>('All');

  // Article Reading View
  if (articleSlug) {
    const article = getArticleBySlug(articleSlug) ?? JOURNAL_ARTICLES[0];
    const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

    return (
      <article className="bg-[#080808] pt-24 pb-24 text-[#EEE9DC] lg:pt-32">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="border-b border-[#C5A05B]/15 pb-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'journal' })}
              className="group inline-flex cursor-pointer items-center gap-2.5 text-xs tracking-[0.2em] text-[#EEE9DC]/75 uppercase transition-colors hover:text-[#C5A05B]"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to The Journal</span>
            </button>
          </div>

          <header className="mt-10">
            <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.2em] text-[#C5A05B] uppercase">
              <span>{article.category}</span>
              <span aria-hidden="true" className="text-[#80633C]">
                ·
              </span>
              <span className="text-[#EEE9DC]/60">{article.dateLabel}</span>
              <span aria-hidden="true" className="text-[#80633C]">
                ·
              </span>
              <span className="text-[#EEE9DC]/60">{article.readTime}</span>
            </div>

            <h1 className="mt-5 font-serif text-3xl leading-[1.15] font-normal tracking-[0.02em] text-[#EEE9DC] sm:text-5xl">
              {article.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed font-light text-[#EEE9DC]/75">
              {article.excerpt}
            </p>
          </header>

          {/* Editorial Placeholder Disclosure */}
          <div className="mt-8 border border-[#C5A05B]/20 bg-[#111111] px-5 py-4">
            <p className="text-xs leading-relaxed text-[#C5A05B]/90">
              {article.editorialNotice}
            </p>
          </div>

          {/* Lead Image */}
          <div className="mt-10 border border-[#C5A05B]/15 bg-[#111111] p-3">
            <BottleVisual
              src={article.image}
              alt={article.imageAlt}
              title={article.title}
              aspectClass="aspect-[16/10]"
              priority
            />
          </div>

          {/* Body Prose */}
          <div className="mt-12 space-y-6 text-base leading-[1.85] font-light text-[#EEE9DC]/82 sm:text-lg">
            {article.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Pull Quote (Clean hairline top/bottom, no thick left bar) */}
          <blockquote className="my-14 border-y border-[#C5A05B]/30 py-8 text-center">
            <p className="font-serif text-2xl leading-relaxed italic text-[#EEE9DC] sm:text-3xl">
              “{article.pullQuote}”
            </p>
          </blockquote>

          {/* Related Reading */}
          <section className="mt-16 border-t border-[#C5A05B]/15 pt-12">
            <p className="text-xs tracking-[0.22em] text-[#C5A05B] uppercase">
              Continue Reading
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate({ page: 'article', slug: item.slug })}
                  className="group cursor-pointer border border-[#C5A05B]/15 bg-[#111111] p-6 text-left transition-colors hover:border-[#C5A05B]/45"
                >
                  <p className="text-[11px] tracking-[0.18em] text-[#C5A05B] uppercase">
                    {item.category} · {item.readTime}
                  </p>
                  <h2 className="mt-2.5 font-serif text-xl leading-snug text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                    {item.title}
                  </h2>
                </button>
              ))}
            </div>
          </section>
        </div>
      </article>
    );
  }

  // Journal Index View
  const featuredArticle = JOURNAL_ARTICLES.find((a) => a.featured) ?? JOURNAL_ARTICLES[0];
  const filteredArticles = JOURNAL_ARTICLES.filter((article) =>
    selectedCategory === 'All' ? true : article.category === selectedCategory
  );

  return (
    <div className="bg-[#080808] pt-28 pb-24 text-[#EEE9DC] lg:pt-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-xs tracking-[0.28em] text-[#C5A05B] uppercase">
            House Dispatches & Monographs
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl lg:text-6xl">
            THE JOURNAL
          </h1>
          <p className="mt-5 text-base leading-relaxed font-light text-[#EEE9DC]/74 sm:text-lg">
            Perspectives on architectural bottle craft, spirits education, design inspiration,
            and House announcements. Editable placeholder articles are presented below pending
            publication of verified press releases.
          </p>
        </motion.div>

        {/* Featured Editorial Lead */}
        <section className="mt-14 border border-[#C5A05B]/20 bg-[#111111]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'article', slug: featuredArticle.slug })}
            className="group grid w-full cursor-pointer grid-cols-1 items-stretch text-left lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <BottleVisual
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt}
                title={featuredArticle.title}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                imgClassName="group-hover:scale-[1.03]"
                priority
              />
            </div>
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] tracking-[0.2em] text-[#C5A05B] uppercase">
                  <span>Featured Dispatch</span>
                  <span aria-hidden="true" className="text-[#80633C]">
                    ·
                  </span>
                  <span>{featuredArticle.category}</span>
                </div>

                <h2 className="mt-5 font-serif text-3xl leading-snug font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B] sm:text-4xl">
                  {featuredArticle.title}
                </h2>

                <p className="mt-5 text-sm leading-relaxed font-light text-[#EEE9DC]/74 sm:text-base">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[#C5A05B]/15 pt-6 text-xs">
                <span className="text-[#EEE9DC]/55">
                  {featuredArticle.dateLabel} · {featuredArticle.readTime}
                </span>
                <span className="inline-flex items-center gap-2 tracking-[0.18em] whitespace-nowrap text-[#C5A05B] uppercase">
                  Read Dispatch <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </button>
        </section>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter journal articles"
          className="mt-14 flex flex-wrap items-center gap-2 border-y border-[#C5A05B]/15 py-5"
        >
          {JOURNAL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer border px-4 py-2 text-xs tracking-[0.15em] whitespace-nowrap uppercase transition-colors ${
                  active
                    ? 'border-[#C5A05B] bg-[#C5A05B] font-medium text-[#080808]'
                    : 'border-[#EEE9DC]/12 text-[#EEE9DC]/70 hover:border-[#C5A05B]/50 hover:text-[#EEE9DC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Article Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col border border-[#C5A05B]/15 bg-[#111111] transition-colors hover:border-[#C5A05B]/40"
            >
              <button
                type="button"
                onClick={() => onNavigate({ page: 'article', slug: article.slug })}
                className="flex h-full cursor-pointer flex-col text-left"
              >
                <BottleVisual
                  src={article.image}
                  alt={article.imageAlt}
                  title={article.title}
                  aspectClass="aspect-[4/3]"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.16em] text-[#C5A05B] uppercase">
                      <span>{article.category}</span>
                      <span aria-hidden="true" className="text-[#80633C]">
                        ·
                      </span>
                      <span className="text-[#EEE9DC]/55">{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl leading-snug font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed font-light text-[#EEE9DC]/68">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#C5A05B]/10 pt-4 text-[11px] tracking-[0.16em] uppercase">
                    <span className="text-[#EEE9DC]/45">{article.dateLabel}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#C5A05B]">
                      Read <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

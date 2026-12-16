import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  getArticleBySlug,
  type JournalCategory,
  type RichParagraph,
} from '../data/journal';
import type { PageRoute } from '../data/siteConfig';
import { ARTICLE_SEO_KEYWORDS } from '../data/seoKeywords';
import {
  buildCanonicalUrl,
  normalizeCanonicalOrigin,
  routeToPath,
} from '../utils/routes';
import { BottleVisual } from '../components/BottleVisual';

interface JournalPageProps {
  articleSlug?: string;
  onNavigate: (route: PageRoute) => void;
}

function handleSpaLinkClick(
  e: MouseEvent<HTMLAnchorElement>,
  route: PageRoute,
  onNavigate: (route: PageRoute) => void
) {
  // Preserve native open-in-new-tab / modifier-key behavior
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }
  e.preventDefault();
  onNavigate(route);
}

function RichParagraphView({
  segments,
  onNavigate,
}: {
  segments: RichParagraph;
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <p className="text-base leading-[1.88] font-light text-[#EEE9DC]/82 sm:text-[1.0625rem]">
      {segments.map((segment, index) => {
        if (typeof segment === 'string') {
          return <span key={index}>{segment}</span>;
        }
        const href = routeToPath(segment.route);
        return (
          <a
            key={index}
            href={href}
            onClick={(e) => handleSpaLinkClick(e, segment.route, onNavigate)}
            className="text-[#C5A05B] underline decoration-[#C5A05B]/45 underline-offset-4 transition-colors hover:text-[#EEE9DC] hover:decoration-[#EEE9DC]"
          >
            {segment.label}
          </a>
        );
      })}
    </p>
  );
}

export function JournalPage({ articleSlug, onNavigate }: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalCategory>('All');

  const activeArticle = articleSlug
    ? getArticleBySlug(articleSlug) ?? JOURNAL_ARTICLES[0]
    : undefined;

  // Inject Schema.org Article and (when visible FAQs exist) matching FAQPage structured data
  useEffect(() => {
    const existingArticle = document.getElementById('varelion-article-jsonld');
    if (existingArticle) existingArticle.remove();
    const existingFaq = document.getElementById('varelion-faq-jsonld');
    if (existingFaq) existingFaq.remove();

    if (!activeArticle) return;

    const kwEntry = ARTICLE_SEO_KEYWORDS[activeArticle.slug];
    const canonicalOrigin = normalizeCanonicalOrigin(window.location.origin);
    const articleCanonicalUrl =
      buildCanonicalUrl(
        { page: 'article', slug: activeArticle.slug },
        window.location.origin
      ) ?? `${canonicalOrigin}/journal/${activeArticle.slug}`;
    const articleScript = document.createElement('script');
    articleScript.id = 'varelion-article-jsonld';
    articleScript.type = 'application/ld+json';
    articleScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: activeArticle.title,
      description: activeArticle.seoDescription,
      image: new URL(activeArticle.image, canonicalOrigin).toString(),
      articleSection: activeArticle.category,
      wordCount: activeArticle.wordCount,
      keywords: kwEntry
        ? [kwEntry.primaryKeyword, ...kwEntry.secondaryKeywords]
        : [activeArticle.category],
      author: {
        '@type': 'Organization',
        name: 'The House of VARELION',
      },
      publisher: {
        '@type': 'Organization',
        name: 'The House of VARELION',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleCanonicalUrl,
      },
    });
    document.head.appendChild(articleScript);

    let faqScript: HTMLScriptElement | null = null;
    if (activeArticle.faqs && activeArticle.faqs.length > 0) {
      faqScript = document.createElement('script');
      faqScript.id = 'varelion-faq-jsonld';
      faqScript.type = 'application/ld+json';
      faqScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: activeArticle.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
      document.head.appendChild(faqScript);
    }

    return () => {
      articleScript.remove();
      faqScript?.remove();
    };
  }, [activeArticle]);

  // =========================================================================
  // DEDICATED FULL-PAGE ARTICLE VIEW (/journal/:slug)
  // =========================================================================
  if (activeArticle) {
    const relatedArticles = JOURNAL_ARTICLES.filter(
      (a) => a.slug !== activeArticle.slug
    ).slice(0, 3);

    return (
      <article className="bg-[#080808] pt-24 pb-24 text-[#EEE9DC] lg:pt-32">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          {/* Breadcrumb & Back Navigation */}
          <nav
            aria-label="Article Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A05B]/15 pb-4 lg:pb-6"
          >
            <a
              href={routeToPath({ page: 'journal' })}
              onClick={(e) => handleSpaLinkClick(e, { page: 'journal' }, onNavigate)}
              className="group inline-flex min-h-[44px] items-center gap-2.5 text-xs tracking-[0.18em] text-[#EEE9DC]/80 uppercase transition-colors hover:text-[#C5A05B] lg:min-h-0"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back to The Journal</span>
            </a>

            <span className="text-xs tracking-[0.14em] text-[#80633C] uppercase">
              Journal / {activeArticle.category}
            </span>
          </nav>

          {/* Article Header (H1 + Clean Unboxed Metadata) */}
          <header className="mt-10">
            <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.2em] text-[#C5A05B] uppercase">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true" className="text-[#80633C]">
                ·
              </span>
              <span className="text-[#EEE9DC]/60">{activeArticle.dateLabel}</span>
              <span aria-hidden="true" className="text-[#80633C]">
                ·
              </span>
              <span className="text-[#EEE9DC]/60">{activeArticle.readTime}</span>
            </div>

            <h1 className="mt-5 font-serif text-3xl leading-[1.14] font-normal tracking-[0.02em] text-[#EEE9DC] sm:text-5xl">
              {activeArticle.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed font-light text-[#EEE9DC]/76">
              {activeArticle.excerpt}
            </p>
          </header>

          {/* Transparent Editorial Disclosure */}
          <div className="mt-8 border border-[#C5A05B]/20 bg-[#111111] px-5 py-4">
            <p className="text-xs leading-relaxed text-[#C5A05B]/90">
              {activeArticle.editorialNotice}
            </p>
          </div>

          {/* Framed Lead Studio Photograph */}
          <figure className="mt-10 border border-[#C5A05B]/15 bg-[#111111] p-3">
            <BottleVisual
              src={activeArticle.image}
              alt={activeArticle.imageAlt}
              title={activeArticle.title}
              aspectClass="aspect-[16/10]"
              priority
            />
            <figcaption className="mt-3 px-1 text-xs text-[#EEE9DC]/50">
              {activeArticle.imageAlt}
            </figcaption>
          </figure>

          {/* Table of Contents for Long-Form Guides */}
          {activeArticle.sections.length > 1 && (
            <nav
              aria-label="In This Article"
              className="mt-10 border border-[#C5A05B]/15 bg-[#0D0D0D] p-6 sm:p-8"
            >
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A05B] uppercase">
                In This Guide
              </p>
              <ol className="mt-3 space-y-1">
                {activeArticle.sections.map((section, idx) => (
                  <li key={section.id} className="flex items-center gap-3 text-sm">
                    <span className="font-serif text-xs text-[#80633C] tabular-nums">
                      0{idx + 1}
                    </span>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex min-h-[44px] flex-1 items-center py-1.5 text-[#EEE9DC]/80 transition-colors hover:text-[#C5A05B] lg:min-h-[34px]"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                {activeArticle.faqs && activeArticle.faqs.length > 0 && (
                  <li className="flex items-center gap-3 text-sm">
                    <span className="font-serif text-xs text-[#80633C] tabular-nums">
                      0{activeArticle.sections.length + 1}
                    </span>
                    <a
                      href="#frequently-asked-questions"
                      className="inline-flex min-h-[44px] flex-1 items-center py-1.5 text-[#EEE9DC]/80 transition-colors hover:text-[#C5A05B] lg:min-h-[34px]"
                    >
                      Frequently Asked Questions
                    </a>
                  </li>
                )}
              </ol>
            </nav>
          )}

          {/* Opening Editorial Prose */}
          <div className="mt-12 max-w-[70ch] space-y-6">
            {activeArticle.introParagraphs.map((paragraph, index) => (
              <RichParagraphView
                key={index}
                segments={paragraph}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          {/* Structured H2 & H3 Article Sections */}
          <div className="mt-14 max-w-[70ch] space-y-14">
            {activeArticle.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-t border-[#C5A05B]/15 pt-10"
              >
                <h2 className="font-serif text-2xl leading-snug font-normal tracking-[0.02em] text-[#EEE9DC] sm:text-3xl">
                  {section.heading}
                </h2>

                <div className="mt-5 space-y-5">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <RichParagraphView
                      key={pIdx}
                      segments={paragraph}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>

                {section.subsections && section.subsections.length > 0 && (
                  <div className="mt-9 space-y-8">
                    {section.subsections.map((sub) => (
                      <div key={sub.heading}>
                        <h3 className="font-serif text-xl font-normal tracking-[0.02em] text-[#C5A05B] sm:text-2xl">
                          {sub.heading}
                        </h3>
                        <div className="mt-3.5 space-y-4">
                          {sub.paragraphs.map((paragraph, spIdx) => (
                            <RichParagraphView
                              key={spIdx}
                              segments={paragraph}
                              onNavigate={onNavigate}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Editorial Pull Quote */}
          <blockquote className="my-16 border-y border-[#C5A05B]/30 py-9 text-center">
            <p className="font-serif text-2xl leading-relaxed italic text-[#EEE9DC] sm:text-3xl">
              “{activeArticle.pullQuote}”
            </p>
          </blockquote>

          {/* Dedicated Visible Frequently Asked Questions Section (Matches FAQPage Schema Verbatim) */}
          {activeArticle.faqs && activeArticle.faqs.length > 0 && (
            <section
              id="frequently-asked-questions"
              aria-labelledby="faq-heading"
              className="my-16 scroll-mt-28 border border-[#C5A05B]/20 bg-[#0D0D0D] p-7 sm:p-10"
            >
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A05B] uppercase">
                Editorial Reference
              </p>
              <h2
                id="faq-heading"
                className="mt-3 font-serif text-2xl font-normal tracking-[0.02em] text-[#EEE9DC] sm:text-3xl"
              >
                Frequently Asked Questions
              </h2>

              <div className="mt-8 divide-y divide-[#C5A05B]/15 border-t border-[#C5A05B]/15">
                {activeArticle.faqs.map((faq, idx) => (
                  <div key={faq.question} className="py-6 first:pt-6 last:pb-0">
                    <div className="flex items-baseline gap-3.5 sm:gap-4">
                      <span
                        className="shrink-0 font-serif text-xs tracking-[0.14em] text-[#C5A05B] tabular-nums"
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0 max-w-[66ch]">
                        <h3 className="font-serif text-xl leading-snug font-normal tracking-[0.01em] text-[#EEE9DC] sm:text-[1.35rem]">
                          {faq.question}
                        </h3>
                        <p className="mt-3 text-sm leading-[1.82] font-light text-[#EEE9DC]/78 sm:text-[0.975rem]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Responsible Adult Audience Note */}
          <div className="border border-[#263A32] bg-[#263A32]/15 px-6 py-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#C5A05B] uppercase">
              Responsible Enjoyment
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#EEE9DC]/72">
              This editorial resource is written exclusively for adults of legal drinking age.
              The House of VARELION encourages moderation and informed appreciation.
            </p>
          </div>

          {/* Internal House Links */}
          {activeArticle.relatedHouseLinks.length > 0 && (
            <section className="mt-14 border-t border-[#C5A05B]/15 pt-12">
              <p className="text-xs tracking-[0.22em] text-[#C5A05B] uppercase">
                Explore The House of VARELION
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {activeArticle.relatedHouseLinks.map((item) => (
                  <a
                    key={item.label}
                    href={routeToPath(item.route)}
                    onClick={(e) => handleSpaLinkClick(e, item.route, onNavigate)}
                    className="group flex flex-col justify-between border border-[#C5A05B]/15 bg-[#111111] p-5 transition-colors hover:border-[#C5A05B]/45"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                        {item.label}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed font-light text-[#EEE9DC]/65">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                      Visit Page{' '}
                      <ArrowRight
                        className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Continue Reading — Related Journal Articles */}
          <section className="mt-14 border-t border-[#C5A05B]/15 pt-12">
            <p className="text-xs tracking-[0.22em] text-[#C5A05B] uppercase">
              Continue Reading
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedArticles.map((item) => (
                <a
                  key={item.slug}
                  href={routeToPath({ page: 'article', slug: item.slug })}
                  onClick={(e) =>
                    handleSpaLinkClick(e, { page: 'article', slug: item.slug }, onNavigate)
                  }
                  className="group flex flex-col justify-between border border-[#C5A05B]/15 bg-[#111111] p-5 transition-colors hover:border-[#C5A05B]/45"
                >
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#C5A05B] uppercase">
                      {item.category} · {item.readTime}
                    </p>
                    <h3 className="mt-2.5 font-serif text-xl leading-snug font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#EEE9DC]/75 uppercase transition-colors group-hover:text-[#C5A05B]">
                    Read Full Guide{' '}
                    <ArrowRight
                      className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </article>
    );
  }

  // =========================================================================
  // JOURNAL INDEX VIEW (/journal)
  // =========================================================================
  const featuredArticle =
    JOURNAL_ARTICLES.find((a) => a.featured) ?? JOURNAL_ARTICLES[0];
  const filteredArticles = JOURNAL_ARTICLES.filter((article) =>
    selectedCategory === 'All' ? true : article.category === selectedCategory
  );

  return (
    <div className="bg-[#080808] pt-28 pb-24 text-[#EEE9DC] lg:pt-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="animate-varelion-enter max-w-3xl">
          <p className="text-xs tracking-[0.28em] text-[#C5A05B] uppercase">
            House Dispatches & Spirits Education
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal tracking-[0.04em] text-[#EEE9DC] sm:text-5xl lg:text-6xl">
            THE JOURNAL
            <span className="mt-3 block font-sans text-xs font-medium tracking-[0.26em] text-[#C5A05B] uppercase sm:text-[13px]">
              Perspectives on Luxury Spirits Craftsmanship & Design
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed font-light text-[#EEE9DC]/74 sm:text-lg">
            In-depth guides on luxury spirits craftsmanship, the four foundational spirit
            categories, architectural bottle design, and perspectives from The House of
            VARELION.
          </p>
        </div>

        {/* Featured Editorial Lead */}
        <section className="mt-14 border border-[#C5A05B]/20 bg-[#111111]">
          <a
            href={routeToPath({ page: 'article', slug: featuredArticle.slug })}
            onClick={(e) =>
              handleSpaLinkClick(
                e,
                { page: 'article', slug: featuredArticle.slug },
                onNavigate
              )
            }
            className="group grid w-full grid-cols-1 items-stretch text-left lg:grid-cols-12"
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
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.16em] text-[#C5A05B] uppercase">
                  <span>Featured Guide</span>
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

              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#C5A05B]/15 pt-6 text-xs">
                <span className="text-[#EEE9DC]/60">
                  {featuredArticle.dateLabel} · {featuredArticle.readTime}
                </span>
                <span className="inline-flex items-center gap-2 tracking-[0.16em] whitespace-nowrap text-[#C5A05B] uppercase">
                  Read Full Guide{' '}
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </a>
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
                className={`inline-flex min-h-[44px] cursor-pointer items-center border px-4 py-2 text-xs tracking-[0.14em] whitespace-nowrap uppercase transition-colors lg:min-h-[38px] ${
                  active
                    ? 'border-[#C5A05B] bg-[#C5A05B] font-medium text-[#080808]'
                    : 'border-[#EEE9DC]/15 text-[#EEE9DC]/75 hover:border-[#C5A05B]/50 hover:text-[#EEE9DC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Blog Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => {
            const articleHref = routeToPath({ page: 'article', slug: article.slug });
            return (
              <article
                key={article.slug}
                className="group flex flex-col border border-[#C5A05B]/15 bg-[#111111] transition-colors hover:border-[#C5A05B]/45"
              >
                <a
                  href={articleHref}
                  onClick={(e) =>
                    handleSpaLinkClick(
                      e,
                      { page: 'article', slug: article.slug },
                      onNavigate
                    )
                  }
                  className="flex h-full flex-col text-left"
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
                      <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] text-[#C5A05B] uppercase">
                        <span>{article.category}</span>
                        <span aria-hidden="true" className="text-[#80633C]">
                          ·
                        </span>
                        <span className="text-[#EEE9DC]/60">{article.readTime}</span>
                      </div>
                      <h2 className="mt-3 font-serif text-2xl leading-snug font-normal text-[#EEE9DC] transition-colors group-hover:text-[#C5A05B]">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed font-light text-[#EEE9DC]/68">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#C5A05B]/10 pt-4 text-xs tracking-[0.14em] uppercase">
                      <span className="text-[#EEE9DC]/55">{article.dateLabel}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#C5A05B]">
                        Read Article{' '}
                        <ArrowRight
                          className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

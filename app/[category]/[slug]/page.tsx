import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPosts, categoryMeta, PostSection } from '@/lib/posts';
import TableOfContents from '@/components/TableOfContents';
import { generateId } from '@/lib/utils';
import ArticleSidebar from '@/components/ArticleSidebar';
import QuickEmailForm from '@/components/QuickEmailForm';
import Breadcrumb from '@/components/Breadcrumb';
import { WebPageJsonLd, SITE_URL, ORG_ID, PERSON_ID, WEBSITE_ID } from '@/components/StructuredData';

function AiImageLabel() {
  return (
    <figcaption className="mt-2 text-xs text-gray-500">
      Immagine generata con IA
    </figcaption>
  );
}

// Rende i link interni scritti nel testo come [etichetta](/percorso/)
function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\(\/[^)]*\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    if (!match) return part;
    return (
      <Link key={i} href={match[2]} className="text-purple-600 underline hover:text-pink-500">
        {match[1]}
      </Link>
    );
  });
}

// Schema FAQPage ricavato dalla sezione H2 "Domande frequenti…": ogni H3 è una domanda,
// i paragrafi che lo seguono sono la risposta. Così il markup coincide sempre col testo visibile.
function buildFaqSchema(sections: PostSection[]) {
  const start = sections.findIndex(
    (s) => s.type === 'heading' && s.level === 2 && /^domande frequenti/i.test(s.content || '')
  );
  if (start === -1) return null;

  const faqs: { question: string; answer: string[] }[] = [];
  for (const s of sections.slice(start + 1)) {
    if (s.type === 'heading' && s.level === 2) break;
    if (s.type === 'heading' && s.level === 3) faqs.push({ question: s.content || '', answer: [] });
    else if (s.type === 'paragraph' && faqs.length) faqs[faqs.length - 1].answer.push(s.content || '');
  }
  if (faqs.length === 0) return null;

  const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: plain(f.answer.join(' ')) },
    })),
  };
}

interface PageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const post = getPostBySlug(category, slug);

  if (!post) {
    return {
      title: 'Articolo non trovato',
    };
  }

  return {
    title: `${post.title} | Perseo`,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { category, slug } = await params;
  const post = getPostBySlug(category, slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const recentPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 5);

  const quickFormTitle =
    category === 'google-ads'
      ? 'Hai bisogno di una consulenza Google Ads urgente?'
      : category === 'meta-ads'
      ? 'Hai bisogno di una consulenza Meta Ads urgente?'
      : 'Hai bisogno di una consulenza SEO urgente?';

  const faqSchema = post.sections ? buildFaqSchema(post.sections) : null;

  const postPath = `/${category}/${slug}/`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}${postPath}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: 'it-IT',
    articleSection: categoryMeta[category]?.name || category,
    ...(post.image && { image: `${SITE_URL}${post.image}` }),
    // name/url espliciti: Google non sempre risolve gli @id tra blocchi JSON-LD diversi
    author: { '@type': 'Person', '@id': PERSON_ID, name: 'Lorenzo Curia', url: `${SITE_URL}/chi-sono/` },
    publisher: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Perseo',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-perseo-orizzontale.png` },
    },
    mainEntityOfPage: { '@id': `${SITE_URL}${postPath}#webpage` },
    isPartOf: { '@id': WEBSITE_ID },
  };

  return (
    <div>
      <WebPageJsonLd
        path={postPath}
        name={`${post.title} | Perseo`}
        description={post.excerpt}
        image={post.image}
        datePublished={post.date}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
        />
      )}
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 text-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <Breadcrumb
            light
            items={[
              { label: 'Blog', href: '/blog' },
              { label: categoryMeta[category]?.name || category, href: `/category/${category}` },
              ...(post.subcategory
                ? [{ label: categoryMeta[post.subcategory]?.name || post.subcategory, href: `/category/${category}/${post.subcategory}` }]
                : []),
              { label: post.title },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm">
            <span>di Lorenzo Curia</span>
            <span>•</span>
            <span>{new Date(post.date).toLocaleDateString('it-IT', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}</span>
            <span>•</span>
            <span>{categoryMeta[category]?.name || category}</span>
          </div>
        </div>
      </section>

      {/* Main layout: article + sidebar */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="article-layout">

            {/* Article content */}
            <article className="min-w-0">
              {post.image && (
                <figure className="mb-8">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-auto rounded-lg"
                  />
                  {post.imageAiGenerated && <AiImageLabel />}
                </figure>
              )}

              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-gray-600 mb-8">{post.excerpt}</p>

                {post.sections && <TableOfContents sections={post.sections} />}

                {post.sections ? (
                  <div className="space-y-6">
                    {post.sections.map((section, index) => {
                      const midPoint = Math.floor(post.sections!.length / 2);
                      const showForm = index === midPoint;
                      return (
                        <div key={index}>
                          {showForm && <QuickEmailForm title={quickFormTitle} />}
                          {(() => { switch (section.type) {
                        case 'heading':
                          if (section.level === 2) {
                            return (
                              <h2 key={index} id={generateId(section.content || '')} className="text-3xl font-bold mt-12 mb-6">
                                {section.content}
                              </h2>
                            );
                          } else if (section.level === 3) {
                            return (
                              <h3 key={index} className="text-2xl font-bold mt-8 mb-4">
                                {section.content}
                              </h3>
                            );
                          } else {
                            return (
                              <h4 key={index} className="text-xl font-bold mt-6 mb-3">
                                {section.content}
                              </h4>
                            );
                          }

                        case 'paragraph':
                          return (
                            <p key={index} className="text-gray-700 leading-relaxed">
                              {renderInline(section.content || '')}
                            </p>
                          );

                        case 'code':
                          return (
                            <pre key={index} className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
                              <code className="text-sm">{section.content}</code>
                            </pre>
                          );

                        case 'image':
                          return (
                            <figure key={index} className="my-8">
                              <img
                                src={section.src || ''}
                                alt={section.alt || ''}
                                className="w-full h-auto rounded-lg shadow-md"
                              />
                              {section.aiGenerated && <AiImageLabel />}
                            </figure>
                          );

                        case 'list':
                          return (
                            <ul key={index} className="list-disc list-inside space-y-2 text-gray-700">
                              {section.items?.map((item, i) => (
                                <li key={i}>{renderInline(item)}</li>
                              ))}
                            </ul>
                          );

                        case 'table':
                          return (
                            <div key={index} className="overflow-x-auto my-8">
                              <table className="w-full border-collapse border border-gray-300">
                                <thead>
                                  <tr className="bg-gray-50">
                                    {section.headers?.map((header, i) => (
                                      <th key={i} className="border border-gray-300 px-6 py-3 text-left font-bold text-gray-900">
                                        {header}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {section.rows?.map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50">
                                      <td className="border border-gray-300 px-6 py-4 align-top">
                                        <strong>{row.label.split(':')[0]}:</strong> {row.label.split(':')[1]}
                                      </td>
                                      <td className="border border-gray-300 px-6 py-4 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                          {row.pro.map((item, j) => (
                                            <li key={j}>{item}</li>
                                          ))}
                                        </ul>
                                      </td>
                                      <td className="border border-gray-300 px-6 py-4 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                          {row.contro.map((item, j) => (
                                            <li key={j}>{item}</li>
                                          ))}
                                        </ul>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );

                        default:
                          return null;
                      }})()}
                        </div>
                      );
                    })}
                  </div>
                ) : post.content ? (
                  <div className="text-gray-700 leading-relaxed space-y-6">
                    {post.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="leading-relaxed">{paragraph}</p>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Trasparenza IA (AI Act art. 50, L. 132/2025) */}
              <aside className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-500">
                <p>
                  <strong className="text-gray-700">Nota sulla trasparenza:</strong> articolo scritto da Lorenzo Curia, che ne ha la responsabilità editoriale. Alcuni testi del blog sono preparati con il supporto di strumenti di intelligenza artificiale e vengono sempre rivisti, verificati e approvati dall&apos;autore prima della pubblicazione.{' '}
                  <Link href="/uso-intelligenza-artificiale/" className="text-purple-600 hover:underline">
                    Come uso l&apos;IA
                  </Link>
                </p>
              </aside>
            </article>

            {/* Sidebar */}
            <ArticleSidebar recentPosts={recentPosts} currentCategory={category} />
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import ReserveTableLink from "../../components/ReserveTableLink";
import { BlogButtons, Linked } from "../../components/BlogBits";
import { createPageMetadata } from "@/lib/seo";
import { blogPosts, formatDate, getBlogPost } from "@/lib/blog-data";
import { getBlogPostingStructuredData } from "@/lib/json-ld";

// Static export: only the slugs listed below exist; anything else is a 404 (dynamicParams must be false)
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) return {};
  return createPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <Nav />
      <main>
        <PageHero
          label={<time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>}
          title={post.title}
          titleClassName="page-hero-title--post"
        />

        <article className="section-bg-cream">
          <div className="section-wrap section-pad flex flex-col gap-10">
            <Link href="/blog" className="section-label blog-back">← All blog posts</Link>
            {/* heroTitle is only a short label on the photo; the H1 above is always the full title */}
            <div className="relative img-overlay blog-photo" style={{ aspectRatio: "16/9" }}>
              <Image src={post.image} alt={post.imageAlt} fill priority className="object-cover" sizes="(max-width: 1280px) 100vw, 1120px" />
              <p className="section-label blog-photo-label">{post.heroTitle}</p>
            </div>

            <div className="blog-post-body flex flex-col gap-10">
              {post.sections.map((section) => (
                <section key={section.heading} className="flex flex-col gap-4">
                  <h2 className="heading-display" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)" }}>
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((text) => (
                    <p key={text} className="body-text"><Linked text={text} /></p>
                  ))}
                  {section.list && (
                    <ul className="body-text list-disc pl-5 flex flex-col gap-2">
                      {section.list.map((item) => (
                        <li key={item}><Linked text={item} /></li>
                      ))}
                    </ul>
                  )}
                  <BlogButtons buttons={section.buttons} />
                </section>
              ))}

              <div className="flex flex-wrap gap-4">
                {/* The last section may already end with a booking button (D-55): don't show two in a row. */}
                {!post.sections.slice(-1).some((s) => s.buttons?.some((b) => b.url.includes("reservego.co"))) && <ReserveTableLink className="btn-gold">Reserve a Table</ReserveTableLink>}
                <Link href="/blog" className="btn-outline-dark">All blog posts</Link>
              </div>

              {others.length > 0 && (
                <nav aria-label="More from the blog" className="flex flex-col gap-3 pt-8 blog-more">
                  <p className="section-label">More from the blog</p>
                  <ul className="flex flex-col gap-2">
                    {others.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`} className="body-text underline underline-offset-4">
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </article>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getBlogPostingStructuredData(post)).replace(/</g, "\\u003c") }}
        />
      </main>
      <Footer />
    </>
  );
}

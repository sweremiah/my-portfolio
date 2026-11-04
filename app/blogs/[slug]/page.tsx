import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import StoryArticle from "@/components/StoryArticle";
import { blogs } from "@/data/blogs";

type BlogPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((blog) => blog.slug === slug);
  if (!post) notFound();
  return {
    title: `${post.title} — Jeremiah Manalang`,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: { title: `${post.title} — Jeremiah Manalang`, description: post.excerpt, url: `/blogs/${post.slug}`, type: "article" },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = blogs.find((blog) => blog.slug === slug);
  if (!post) notFound();

  return (
    <StoryArticle title={post.title} period={post.category} path={`/blogs/${post.slug}`} className="blog-article">
      <a className="blog-back" href="/#blog">← Back to blog posts</a>
      <p className="blog-excerpt">{post.excerpt}</p>
      <figure className="blog-cover">
        <Image src={post.image.src} alt={post.image.alt} width={900} height={600} sizes="(max-width: 728px) calc(100vw - 48px), 680px" priority />
        <figcaption>{post.image.caption}</figcaption>
      </figure>
      {post.sections.map((section, index) => (
        <section className="story-prose" key={section.heading} aria-labelledby={`blog-section-${index}`}>
          <h2 id={`blog-section-${index}`}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
    </StoryArticle>
  );
}

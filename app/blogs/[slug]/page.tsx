import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import StoryArticle from "@/components/StoryArticle";
import { blogs } from "@/data/blogs";
import { defaultOgImage } from "@/lib/og";

type BlogPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((blog) => blog.slug === slug);
  if (!post) notFound();
  return {
    title: `${post.title} — Jeremiah Manalang`,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      title: `${post.title} — Jeremiah Manalang`,
      description: post.excerpt,
      url: `/blogs/${post.slug}`,
      type: "article",
      images: [defaultOgImage],
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = blogs.find((blog) => blog.slug === slug);
  if (!post) notFound();

  return (
    <StoryArticle
      title={post.title}
      period={post.category}
      path={`/blogs/${post.slug}`}
    >
      <Link
        href="/"
        className="mb-5 inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>
      <p className="mb-6 text-base leading-relaxed text-ink-secondary">
        {post.excerpt}
      </p>
      <figure className="mb-7">
        <div className="overflow-hidden rounded-lg border border-line bg-surface-subtle">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={900}
            height={600}
            sizes="(max-width: 760px) 100vw, 700px"
            priority
            className="h-auto w-full object-cover"
          />
        </div>
        <figcaption className="mt-2 font-mono text-[11px] text-muted">
          {post.image.caption}
        </figcaption>
      </figure>
      {post.sections.map((section, index) => (
        <section
          className="story-prose"
          key={section.heading}
          aria-labelledby={`blog-section-${index}`}
        >
          <h2 id={`blog-section-${index}`}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </StoryArticle>
  );
}

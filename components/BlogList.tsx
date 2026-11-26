import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";

export default function BlogList() {
  if (blogs.length === 0) return null;
  return (
    <section
      id="blog"
      className="px-4 py-9 sm:px-6 sm:py-10"
      aria-labelledby="blog-heading"
    >
      <h2
        id="blog-heading"
        className="mb-5 text-lg font-semibold tracking-[-0.025em] text-ink"
      >
        Writing
      </h2>
      <div className="grid gap-3.5">
        {blogs.map((post) => (
          <article key={post.slug}>
            <Link
              href={`/blogs/${post.slug}`}
              className="group grid grid-cols-1 gap-4 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-line-strong sm:grid-cols-[150px_minmax(0,1fr)]"
            >
              <div className="overflow-hidden rounded-md border border-line bg-surface-subtle">
                <Image
                  src={post.image.src}
                  alt=""
                  width={180}
                  height={120}
                  sizes="(max-width: 640px) 100vw, 150px"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-ink group-hover:underline underline-offset-4">
                    {post.title}
                  </h3>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  />
                </div>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  {post.category}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

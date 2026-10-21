import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";

export default function BlogList() {
  if (blogs.length === 0) return null;
  return (
    <section id="blog" className="engineering-section" aria-labelledby="blog-heading">
      <div className="section-heading"><h2 id="blog-heading">Blog</h2></div>
      <div className="blog-list">
        {blogs.map((post) => (
          <article key={post.slug}>
            <Link className="blog-preview" href={`/blogs/${post.slug}`}>
              <Image src={post.image.src} alt="" width={180} height={120} sizes="(max-width: 600px) 96px, 180px" />
              <div>
                <p className="eyebrow">{post.category}</p>
                <h3>{post.title}<ArrowUpRight size={18} aria-hidden="true" /></h3>
                <p className="blog-preview-excerpt">{post.excerpt}</p>
                <span className="blog-preview-action">Read article <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import StoryArticle from "@/components/StoryArticle";

export const metadata: Metadata = {
  title: "My Learnings from Work — Jeremiah Manalang",
  alternates: { canonical: "/blogs/my-learnings-from-work" },
};

export default function BlogPage() {
  return (
    <StoryArticle title="My Learnings from Work" period="Coming soon" path="/blogs/my-learnings-from-work">
      <div className="story-prose">
        {/* Replace this paragraph with your blog. Add StoryGallery with any number of images. */}
        <p>A space for my reflections, lessons, and experiences from work. The full post is coming soon.</p>
      </div>
    </StoryArticle>
  );
}

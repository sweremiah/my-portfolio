export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: { src: string; alt: string; caption: string };
  sections: { heading: string; paragraphs: string[] }[];
};

// One source for the landing list, article pages, Stories picker, and sitemap.
export const blogs: BlogPost[] = [
  {
    slug: "my-learnings-from-work",
    title: "My Learnings from Work",
    excerpt: "A few practical notes on offline workflows, integrations, and connecting hardware with software.",
    category: "Sample article",
    image: {
      src: "/images/story-workspace.svg",
      alt: "Illustration of a desk, computer, and workspace beside a window",
      caption: "Workspace illustration · sample image from this portfolio",
    },
    sections: [
      {
        heading: "Start with the workflow",
        paragraphs: [
          "Useful software starts with understanding the work around it: who captures information, who reviews it, and what happens when a connection is unreliable. A working screen is only one part of that process.",
          "Sales Mobility Approval is one example from this portfolio. Its inventory workflow connects branch capture, local storage, synchronization, approvals, and Infor M3. Each step needs to make sense to the person using it.",
        ],
      },
      {
        heading: "Make the boundaries clear",
        paragraphs: [
          "Offline capture and synchronization solve different problems. IndexedDB supports local inventory capture, while Laravel and REST APIs connect that data with the enterprise workflow. Treating these as distinct responsibilities makes the system easier to explain and reason about.",
          "The same idea appears in Keynergy: physical input, a Python/Firebase pipeline, and a C# desktop visualization each have a clear role. The interesting engineering work happens where those parts meet.",
        ],
      },
      {
        heading: "Stay curious, keep it practical",
        paragraphs: [
          "A small project can be a useful way to explore a different tradeoff. Manna keeps reading progress in local storage without accounts or a backend. That approach fits a tool intended for quick, distraction-free daily use.",
          "These sample notes reflect the range of work in this portfolio: enterprise applications, connected hardware, and small web tools. The common thread is choosing an approach that fits the problem, then making it understandable for the people who use it.",
        ],
      },
    ],
  },
];

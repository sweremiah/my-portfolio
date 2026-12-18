import Image from "next/image";

export type StoryImage = {
  src: string;
  alt: string;
  caption: string;
};

type StoryGalleryProps = {
  images: StoryImage[];
  layout?: "feature" | "polaroid";
};

export default function StoryGallery({
  images,
  layout = "polaroid",
}: StoryGalleryProps) {
  if (!images.length) return null;
  return (
    <div
      className={
        layout === "feature"
          ? "my-7 grid grid-cols-1 gap-4"
          : "my-7 grid grid-cols-1 gap-4 sm:grid-cols-2"
      }
      role="region"
      aria-label={layout === "feature" ? "Featured image" : "Photo gallery"}
    >
      {images.map((image) => (
        <figure key={image.src + image.caption} className="min-w-0">
          <div className="overflow-hidden rounded-lg border border-line bg-surface-subtle">
            <Image
              src={image.src}
              alt={image.alt}
              width={900}
              height={600}
              sizes={
                layout === "feature"
                  ? "(max-width: 760px) 100vw, 700px"
                  : "(max-width: 640px) 100vw, 340px"
              }
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 font-mono text-[11px] text-muted">
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

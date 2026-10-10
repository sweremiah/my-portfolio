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

export default function StoryGallery({ images, layout = "polaroid" }: StoryGalleryProps) {
  return (
    <div
      className={`story-gallery story-gallery--${layout}`}
      role="region"
      aria-label={layout === "feature" ? "Featured image" : "Photo gallery"}
      tabIndex={layout === "polaroid" ? 0 : undefined}
    >
      {images.map((image) => (
        <figure key={image.src + image.caption} className="story-photo">
          <Image
            src={image.src}
            alt={image.alt}
            width={900}
            height={600}
            sizes={layout === "feature" ? "(max-width: 688px) 100vw, 640px" : "(max-width: 600px) 70vw, 210px"}
          />
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

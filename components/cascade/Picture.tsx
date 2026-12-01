import { images, type ImageName } from "@/data/cascade";

/**
 * A capture of the editor at its own size, as AVIF with a WebP fallback at
 * the widths it was encoded at. Width and height are always set, so nothing
 * shifts while it loads.
 */
export function Picture({
  name,
  alt,
  sizes,
  priority = false,
  className,
}: {
  name: ImageName;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const image = images[name];
  const srcSet = (ext: "avif" | "webp") =>
    image.widths.map((w) => `/cascade/${name}-${w}.${ext} ${w}w`).join(", ");
  const fallback = image.widths[image.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={`/cascade/${name}-${fallback}.webp`}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}

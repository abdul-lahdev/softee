import Image from "next/image";

/** Photo that fills its (relative) parent. */
export function Photo({
  src,
  alt = "",
  className = "",
  sizes = "(min-width: 1024px) 30vw, 60vw",
  eager = false,
}: {
  src: string;
  /** Leave empty when the photo is only decoration. */
  alt?: string;
  className?: string;
  sizes?: string;
  /** Set for photos visible before scrolling. */
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`object-cover ${className}`}
    />
  );
}

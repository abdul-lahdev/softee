import Image from "next/image";

/** Decorative photo that fills its (relative) parent. */
export function Photo({
  src,
  className = "",
  sizes = "(min-width: 1024px) 30vw, 60vw",
  eager = false,
}: {
  src: string;
  className?: string;
  sizes?: string;
  /** Set for photos visible before scrolling. */
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`object-cover ${className}`}
    />
  );
}

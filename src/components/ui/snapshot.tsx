import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The one photo frame on the storefront: 20px corners, no outline (the photo's own oat ground
 * separates it from the paper). Photos sit flat. Small thumbnails (under ~80px) override the
 * radius with `rounded-sm`, round avatars with `rounded-pill`. Put it first in `cn()`.
 */
export const photoFrame = "relative overflow-hidden rounded-m";

/**
 * Editorial photo in the shared `photoFrame` on an oat placeholder, for story, occasion and
 * visit photos. Size, aspect and position go in `className`.
 */
export function Snapshot({
  src,
  alt,
  sizes,
  priority,
  className,
  imageClassName,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Size/aspect/position of the frame. */
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={cn(photoFrame, "bg-oat", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        quality={100}
        sizes={sizes}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}

/** Transparent cookie cut-outs in public/images/cutouts (made from the product photos). */
export type CutoutName = "chocolate-chunk" | "double-chocolate" | "red-velvet" | "white-chocolate-almond";

const cutoutSize: Record<CutoutName, [number, number]> = {
  "chocolate-chunk": [932, 738],
  "double-chocolate": [829, 680],
  "red-velvet": [882, 700],
  "white-chocolate-almond": [961, 744],
};

/**
 * Purely decorative cookie scattered over a panel edge. Hidden from assistive tech and
 * never clickable; callers position it (absolute) and hide it where it would crowd text.
 * It rolls to its place as the page scrolls, in from the side named by `from` (globals.css, roll-in).
 */
export function Cutout({
  name,
  width,
  from = "left",
  className,
}: {
  name: CutoutName;
  width: number;
  from?: "left" | "right";
  className?: string;
}) {
  const [w, h] = cutoutSize[name];
  return (
    // The shadow is on the still box, so it stays under the cookie while that turns.
    <span
      aria-hidden
      style={{ width }}
      className={cn(
        "pointer-events-none absolute drop-shadow-[0_10px_12px_color-mix(in_srgb,var(--ink)_22%,transparent)] select-none",
        from === "right" && "[--roll:-1]",
        className,
      )}
    >
      <Image
        src={`/images/cutouts/${name}.png`}
        alt=""
        width={w}
        height={h}
        quality={100}
        sizes={`${width}px`}
        draggable={false}
        className="block h-auto w-full roll-in"
      />
    </span>
  );
}

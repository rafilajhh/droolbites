import { cn } from "@/lib/cn";

const colors = ["bg-accent-magenta", "bg-accent-mustard", "bg-accent-teal", "bg-accent-lavender", "bg-accent-orange", "bg-accent-cobalt"];
const COUNT = 14;

/**
 * Sprinkles in the logo's colors bursting once from the middle of the success page's check. Decorative;
 * with reduced motion there are none. Sits inside a `relative` box.
 */
export function SprinkleBurst() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 hidden items-center justify-center motion-safe:flex">
      {Array.from({ length: COUNT }, (_, i) => {
        // Evenly around the circle, alternating near and far, with a slight fall at the end.
        const angle = (i / COUNT) * 2 * Math.PI;
        const reach = i % 2 ? 52 : 78;
        return (
          <span
            key={i}
            style={
              {
                "--x": `${Math.round(Math.cos(angle) * reach)}px`,
                "--y": `${Math.round(Math.sin(angle) * reach + 14)}px`,
                "--r": `${(i * 67) % 360}deg`,
              } as React.CSSProperties
            }
            className={cn("absolute h-3 w-1 animate-sprinkle-burst rounded-pill [animation-delay:200ms]", colors[i % colors.length])}
          />
        );
      })}
    </span>
  );
}

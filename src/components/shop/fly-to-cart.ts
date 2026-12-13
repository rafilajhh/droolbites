/** How long the toss takes. The drawer waits for it, so it stays short. */
const FLIGHT_MS = 480;
/** The photo's size when it drops into the bag. */
const LANDED_PX = 20;

export type Flight = { landed: Promise<void>; cancel: () => void };

const onScreen = (r: DOMRect) => r.width > 0 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;

/**
 * Tosses the product's photo, cut round like a cookie, from its card (or the product page's photo) into the
 * header's bag, which gives a small bounce. Purely visual: null when there is nothing to show (reduced
 * motion, the photo or the bag off screen), and the caller carries on at once.
 */
export function flyToCart(button: HTMLElement): Flight | null {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const bag = document.querySelector<HTMLElement>("[data-cart-bag]");
  const photo = (button.closest("article, section") ?? document).querySelector<HTMLImageElement>("[data-cart-photo] img");
  if (!bag || !photo?.currentSrc) return null;
  const to = bag.getBoundingClientRect();
  if (!onScreen(to)) return null;
  // On a phone the pinned buy bar adds while the photo is scrolled away: start at the button then.
  const photoRect = photo.getBoundingClientRect();
  const from = onScreen(photoRect) ? photoRect : button.getBoundingClientRect();

  const size = Math.min(150, Math.max(72, Math.min(photoRect.width, photoRect.height) * 0.6));
  const x0 = from.left + from.width / 2 - size / 2;
  const y0 = Math.max(0, from.top + from.height / 2 - size / 2);
  const dx = to.left + to.width / 2 - size / 2 - x0;
  const dy = to.top + to.height / 2 - size / 2 - y0;

  // Two boxes, one per axis: slow across and quick up makes the path an arc. It shrinks late, so it stays
  // recognisable on the way.
  const across = document.createElement("div");
  across.setAttribute("aria-hidden", "true");
  across.style.cssText = `position:fixed;left:${x0}px;top:${y0}px;width:${size}px;height:${size}px;z-index:40;pointer-events:none`;
  const up = document.createElement("img");
  up.src = photo.currentSrc;
  up.alt = "";
  up.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:999px";
  across.append(up);
  document.body.append(across);

  const options = { duration: FLIGHT_MS, fill: "forwards" } as const;
  across.animate({ translate: ["0 0", `${dx}px 0`] }, { ...options, easing: "cubic-bezier(0.4, 0.1, 0.7, 0.8)" });
  up.animate({ translate: ["0 0", `0 ${dy}px`] }, { ...options, easing: "cubic-bezier(0.2, 0.6, 0.6, 1)" });
  up.animate({ scale: ["1", `${LANDED_PX / size}`], rotate: ["0deg", "50deg"] }, { ...options, easing: "cubic-bezier(0.5, 0.1, 0.9, 0.6)" });

  // A timer, not animation.finished: that one stalls in a background tab and would hold the drawer.
  let timer: ReturnType<typeof setTimeout>;
  const landed = new Promise<void>((resolve) => {
    timer = setTimeout(() => {
      across.remove();
      bag.animate({ scale: ["1", "1.25", "1"] }, { duration: 260, easing: "ease-out" });
      resolve();
    }, FLIGHT_MS);
  });
  return {
    landed,
    cancel: () => {
      clearTimeout(timer);
      across.remove();
    },
  };
}

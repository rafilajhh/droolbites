import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, QrCode, Store, Truck } from "lucide-react";
import { directionsUrl } from "@/components/content/hours";
import { BrowniePicker } from "@/components/home/brownie-picker";
import { ReviewBand } from "@/components/home/review-band";
import { Chip, Sticker } from "@/components/ui/badges";
import { ArrowLink, buttonClasses } from "@/components/ui/button";
import { Cutout, Snapshot, photoFrame } from "@/components/ui/snapshot";
import { MenuItemCard } from "@/components/shop/menu-item-card";
import { OccasionCard } from "@/components/shop/occasion-card";
import { toShopCategories } from "@/components/shop/shop-product";
import { UspMarquee } from "@/components/shop/usp-marquee";
import { productContent, productLong } from "@/content/products";
import { getLocale, getMessages } from "@/i18n/server";
import { homeMessages } from "@/i18n/messages/home";
import { storyMessages } from "@/i18n/messages/pages/story";
import { getMenu } from "@/lib/catalog";
import { PAYMENT_GROUPS, paymentKindEnabled } from "@/lib/order-status";
import { getPaymentOptions } from "@/lib/payments";
import { cn } from "@/lib/cn";
import { formatRupiah } from "@/lib/format";
import { getStoreSettings } from "@/lib/settings";

const eyebrow = "font-mono text-[13px] leading-[20px] font-semibold tracking-[1px] text-primary";
const sectionTitle = "font-display type-section font-bold text-balance text-foreground";
const sectionSub = "max-w-[560px] text-pretty text-base leading-normal text-muted-foreground lg:text-lg";
const px = "px-4 sm:px-8 lg:px-16";
/** Mobile hero art direction: where each 0.45× copy of the hero photo is pinned, and the part it keeps. */
const heroCorners = [
  "top-0 left-0 [mask-image:radial-gradient(ellipse_300px_330px_at_0_0,#000_55%,transparent)]",
  "right-0 bottom-0 [mask-image:radial-gradient(ellipse_330px_300px_at_100%_100%,#000_55%,transparent)]",
];

// The title and description are the root layout's site defaults, in the visitor's language.
export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * pen: Landing page (syGdV). Content sections carry `section-y`; the tinted panels between
 * them (brownies, story, reviews) carry no outer padding, so every gap is one section-y.
 */
/** How long the home page waits for the gateway's channel list (cached 10 min) before it goes by store settings alone. */
const CHANNELS_WAIT_MS = 1500;

export default async function HomePage() {
  // The payment kinds checkout offers right now, like the FAQ: store settings plus the gateway's active channels.
  // Started alongside the rest and capped, so a slow gateway never holds up the landing page.
  const payments = getStoreSettings().then((s) =>
    Promise.race([
      getPaymentOptions(s).then(({ methods }) => methods),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), CHANNELS_WAIT_MS)),
    ]),
  );
  const [t, story, locale, menu, settings, offered] = await Promise.all([
    getMessages(homeMessages),
    getMessages(storyMessages),
    getLocale(),
    getMenu(),
    getStoreSettings(),
    payments,
  ]);
  const categories = toShopCategories(menu, locale);
  const products = categories.flatMap((c) => c.products);
  const cookies = categories.find((c) => c.slug === "soft-cookies")?.products ?? [];
  const tiramisu = categories.find((c) => c.slug === "tiramisu")?.products ?? [];
  const brownies = categories.find((c) => c.slug === "brownies")?.products.find((p) => p.variants.length > 1);
  const brownieRow = menu.flatMap((c) => c.products).find((p) => p.slug === brownies?.slug);
  const newProduct = products.find((p) => productContent[p.slug]?.badge?.label.en === "New");
  const cookiesFrom = cookies.length ? Math.min(...cookies.map((p) => p.fromPrice)) : null;
  const directions = directionsUrl(settings);

  const kinds = (["qris", "ewallet", "va"] as const).filter((kind) =>
    offered === null
      ? paymentKindEnabled(settings, kind)
      : PAYMENT_GROUPS.some((group) => group.key === kind && group.methods.some((m) => offered.includes(m))),
  );
  const payKinds = kinds.map((kind) => t.usp.pay[kind]);
  const payLabel =
    payKinds.length > 1 ? `${t.usp.pay.lead} ${payKinds.slice(0, -1).join(", ")}${locale === "id" && payKinds.length > 2 ? "," : ""} ${t.usp.pay.or} ${payKinds.at(-1)}` : payKinds.length ? `${t.usp.pay.lead} ${payKinds[0]}` : null;

  const usps = [
    ...(settings.deliveryEnabled ? [{ icon: Truck, label: t.usp.delivery(settings.city) }] : []),
    ...(settings.pickupEnabled ? [{ icon: Store, label: t.usp.pickup(settings.address.split(",")[0].trim()) }] : []),
    ...(payLabel ? [{ icon: QrCode, label: payLabel }] : []),
  ];

  return (
    <div className="flex w-full flex-col">
      {/* Hero */}
      <section className="w-full px-3 pb-3 sm:px-6 sm:pb-6">
        {/* A full-bleed panel with content over the photo: no photoFrame ring, its own edge is enough. */}
        <div className={cn(
            "relative flex min-h-[520px] overflow-hidden rounded-m w-full flex-col items-center justify-center gap-5 [--focus-ring:var(--white)] px-5 py-12 text-center sm:gap-6 lg:min-h-[520px] lg:px-40 xl:min-h-[600px]",
          )}>
          <Image
            src="/images/site/hero-background.png"
            alt={t.heroAlt}
            fill
            priority
            quality={100}
            sizes="(min-width: 1440px) 1392px, 100vw"
            className="object-cover motion-safe:animate-hero-settle"
          />
          {/* Below md the centred crop is plain green (the desserts sit at the photo's edges), so two
              smaller copies, faded out with a mask, frame the copy from the top-left and bottom-right. */}
          {heroCorners.map((corner) => (
            <div key={corner} className={cn("absolute h-[461px] w-[691px] md:hidden", corner)} aria-hidden>
              {/* The hero's own sizes below md, so the browser reuses that file instead of fetching a second,
                  larger one; the copies are masked and dimmed, so its resolution is plenty. */}
              <Image src="/images/site/hero-background.png" alt="" fill quality={100} sizes="100vw" />
            </div>
          ))}
          <div
            className="absolute inset-0 bg-radial-[ellipse_55%_60%_at_50%_50%] from-ink/70 to-ink/15 max-lg:from-ink/75 max-lg:to-ink/45"
            aria-hidden
          />
          {/* One line in both languages from 320px; nowrap so the wider fallback font can't wrap it while the web
              font loads (that would move everything under it). */}
          <Chip className="relative bg-highlight! whitespace-nowrap text-ink motion-safe:animate-hero-rise">{t.hero.chip}</Chip>
          <h1 className="relative w-full font-display type-hero font-bold text-balance text-white motion-safe:animate-hero-rise motion-safe:[animation-delay:70ms]">{t.hero.title}</h1>
          <p className="relative max-w-[600px] text-pretty text-[17px] leading-[26px] text-white motion-safe:animate-hero-rise motion-safe:[animation-delay:140ms] lg:text-xl lg:leading-[30px]">
            {t.hero.sub}
          </p>
          {/* On phones the buttons stack at one full width (max 400px). A row that wraps only when the labels
              don't fit would wrap or not depending on the font, so the copy jumped when the web font arrived. */}
          <div className="relative flex items-center justify-center gap-4 pt-2 max-sm:w-full max-sm:max-w-[400px] max-sm:flex-col max-sm:items-stretch max-sm:gap-3 motion-safe:animate-hero-rise motion-safe:[animation-delay:210ms]">
            <Link href="/menu" className={buttonClasses("inverse", "text-moss-deep!")}>
              {t.hero.order}
            </Link>
            <Link
              href="/location"
              className={buttonClasses("secondary", "text-white! inset-ring-white! hover:bg-white/10!")}
            >
              {t.hero.visit}
            </Link>
          </div>
          {cookiesFrom !== null ? (
            <div className="relative flex flex-wrap items-center justify-center gap-2.5">
              {/* The logo's letter colors, as a little row of sprinkles: they drop on last, like the topping. */}
              <span className="flex items-center gap-2.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-accent-magenta motion-safe:animate-sprinkle-drop motion-safe:[animation-delay:500ms]" />
                <span className="size-2.5 rounded-full bg-accent-mustard motion-safe:animate-sprinkle-drop motion-safe:[animation-delay:590ms]" />
                <span className="size-2.5 rounded-full bg-accent-teal motion-safe:animate-sprinkle-drop motion-safe:[animation-delay:680ms]" />
                <span className="size-2.5 rounded-full bg-accent-lavender motion-safe:animate-sprinkle-drop motion-safe:[animation-delay:770ms]" />
              </span>
              <p className="font-mono text-[13px] leading-[20px] font-semibold text-white sm:text-sm sm:leading-[21px]">
                {t.hero.proof(products.length, formatRupiah(cookiesFrom))}
              </p>
            </div>
          ) : null}
          {/* The newest product as a paper sticker in the corner, clear of the centred copy. */}
          {newProduct ? (
            <Link
              href={`/menu/${newProduct.slug}`}
              className="absolute right-10 bottom-14 hidden rounded-pill transition-transform hover:scale-105 motion-safe:animate-sticker-slap motion-safe:[animation-delay:950ms] motion-reduce:transition-none motion-reduce:hover:scale-100 lg:block xl:right-16 xl:bottom-20"
            >
              <Sticker>{t.hero.sticker(newProduct.name)}</Sticker>
            </Link>
          ) : null}
        </div>
      </section>

      {/* USP strip — endless marquee */}
      <UspMarquee items={usps} label={t.usp.label} pauseLabel={t.usp.pause} />

      {/* Cookies */}
      {cookies.length ? (
        <section className={cn("section-y flex w-full flex-col gap-6 lg:gap-8", px)} aria-labelledby="home-cookies">
          <SectionHead
            id="home-cookies"
            eyebrowText={t.cookies.eyebrow}
            title={t.cookies.title}
            sub={t.cookies.sub(cookies.length)}
            link={<ArrowLink href="/menu?category=soft-cookies">{t.cookies.link}</ArrowLink>}
          />
          <div className="grid w-full grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">
            {cookies.map((p) => (
              <MenuItemCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Brownies band */}
      {brownies && brownieRow ? (
        <section className="w-full px-3 sm:px-6" aria-labelledby="home-brownies">
          <div className="panel-y flex w-full flex-col items-center gap-6 rounded-m bg-tint-lavender px-5 sm:px-10 lg:flex-row lg:gap-16 lg:px-16">
            <div data-cart-photo className={cn(photoFrame, "aspect-[560/500] w-full max-w-[560px] shrink-0 bg-oat lg:max-w-[420px] xl:max-w-[520px]")}>
              <Image
                src={brownies.imageUrl}
                alt={t.browniesAlt}
                fill
                quality={100}
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
            </div>
            <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-6">
              <p className={eyebrow}>{t.brownies.eyebrow}</p>
              <h2 id="home-brownies" className={sectionTitle}>
                {t.brownies.title}
              </h2>
              <p className="text-pretty text-base leading-normal text-muted-foreground lg:text-lg">
                {productLong(brownieRow.slug, brownieRow.description, locale)}
              </p>
              <BrowniePicker product={brownies} legend={t.brownies.sizes} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Tiramisu: on the cookie row's tracks, so the cards are the same size as the cookies above. From lg the
          heading takes the first two columns and the cards the other two. */}
      {tiramisu.length ? (
        <section
          className={cn("section-y grid w-full grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6", px)}
          aria-labelledby="home-tiramisu"
        >
          <SectionHead
            id="home-tiramisu"
            eyebrowText={t.tiramisu.eyebrow}
            title={t.tiramisu.title}
            sub={t.tiramisu.sub}
            link={<ArrowLink href="/menu?category=tiramisu">{t.tiramisu.link}</ArrowLink>}
            className="col-span-2 lg:flex-col lg:items-start lg:justify-center lg:gap-6 lg:self-center lg:pr-10"
          />
          {tiramisu.map((p) => (
            <MenuItemCard key={p.id} product={p} />
          ))}
        </section>
      ) : null}

      {/* Story band (owner-requested, after Levain's tinted story panel): a framed snapshot and a
          short home line, with a cookie cut-out resting on the panel edge. */}
      <section className="w-full px-3 sm:px-6" aria-labelledby="home-story">
        <div className="panel-y relative flex w-full flex-col items-center gap-6 rounded-m bg-mint px-5 sm:px-10 lg:flex-row lg:gap-20 lg:px-16">
          <Cutout
            name="chocolate-chunk"
            width={132}
            className="-bottom-8 left-[-10px] hidden lg:block"
          />
          <div className="relative w-full max-w-[440px] shrink-0 px-2 lg:w-[360px] lg:px-0 xl:w-[440px]">
            <Snapshot
              src="/images/site/hero-cookies.png"
              alt={t.story.alt}
              sizes="(min-width: 1024px) 440px, 90vw"
              className="aspect-[16/10] w-full md:aspect-[4/5]"
              imageClassName="object-[50%_62%]"
            />
            <Cutout
              name="double-chocolate"
              width={120}
              from="right"
              className="-right-14 -bottom-9 hidden lg:block"
            />
          </div>
          <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-6 lg:max-w-[640px]">
            <h2 id="home-story" className={sectionTitle}>
              {t.story.title}
            </h2>
            <p className="text-pretty text-base leading-normal text-muted-foreground lg:text-lg">{story.body}</p>
            <ArrowLink href="/our-story">{t.story.link}</ArrowLink>
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className={cn("section-y flex w-full flex-col gap-6 lg:gap-8", px)} aria-labelledby="home-occasions">
        <SectionHead id="home-occasions" eyebrowText={t.occasions.eyebrow} title={t.occasions.title} />
        <div className="grid w-full grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-3">
          <OccasionCard
            image="/images/site/gift-box.png"
            alt={t.occasions.gifting.alt}
            title={t.occasions.gifting.title}
            body={t.occasions.gifting.body}
            href="/menu"
            linkLabel={t.occasions.gifting.link}
          />
          <OccasionCard
            image="/images/site/party-spread.png"
            alt={t.occasions.gatherings.alt}
            title={t.occasions.gatherings.title}
            body={t.occasions.gatherings.body}
            href="/menu?category=brownies"
            linkLabel={t.occasions.gatherings.link}
          />
          <OccasionCard
            image="/images/site/story-bakers.png"
            alt={t.occasions.kitchen.alt}
            title={t.occasions.kitchen.title}
            body={t.occasions.kitchen.body}
            href="/our-story"
            linkLabel={t.occasions.kitchen.link}
          />
        </div>
      </section>

      {/* Reviews (illustrative) */}
      <ReviewBand t={t.reviews} products={products} city={settings.city} />

      {/* Visit */}
      <section
        className={cn("section-y flex w-full flex-col items-center gap-8 lg:flex-row lg:gap-16", px)}
        aria-labelledby="home-visit"
      >
        <Snapshot
          src="/images/site/store-front.png"
          alt={t.visit.alt}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="aspect-[640/389] w-full shrink-0 lg:w-[640px]"
        />
        <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-6">
          <p className={eyebrow}>{t.visit.eyebrow}</p>
          <h2 id="home-visit" className={sectionTitle}>
            {t.visit.title}
          </h2>
          <div className="flex w-full gap-3.5 rounded-sm bg-mint p-5">
            <MapPin className="size-[22px] shrink-0 text-foreground" aria-hidden />
            <address className="flex-1 text-base leading-normal font-semibold text-foreground not-italic">
              {settings.address}
            </address>
          </div>
          <a href={directions} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary")}>
            {t.visit.directions}
          </a>
        </div>
      </section>
    </div>
  );
}

function SectionHead({
  id,
  eyebrowText,
  title,
  sub,
  link,
  className,
}: {
  id: string;
  eyebrowText: string;
  title: string;
  sub?: string;
  link?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-12",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <p className={eyebrow}>{eyebrowText}</p>
        <h2 id={id} className={sectionTitle}>
          {title}
        </h2>
        {sub ? <p className={sectionSub}>{sub}</p> : null}
      </div>
      {link ? <div className="shrink-0">{link}</div> : null}
    </div>
  );
}

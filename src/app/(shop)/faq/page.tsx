import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Eyebrow } from "@/components/content/eyebrow";
import { formatOpeningHours } from "@/components/content/hours";
import { toShopCategories } from "@/components/shop/shop-product";
import { AccordionItem } from "@/components/ui/accordion";
import { ArrowLink } from "@/components/ui/button";
import { photoFrame } from "@/components/ui/snapshot";
import { brownieServings } from "@/content/products";
import { faqMessages, type FaqFacts } from "@/i18n/messages/pages/faq";
import { getLocale, getMessages } from "@/i18n/server";
import { getMenu } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { formatRupiah } from "@/lib/format";
import { PAYMENT_GROUPS, PRIMARY_VA_COUNT, paymentMethodInfo } from "@/lib/order-status";
import { getPaymentOptions } from "@/lib/payments";
import { getStoreSettings } from "@/lib/settings";
import { whatsappUrl } from "@/lib/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages(faqMessages);
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: "/faq" } };
}

/** 23px tall with 9px of hit-slop above and below (41px); the links sit 18px apart so those areas never overlap. */
const contactLink =
  "relative flex w-fit items-center gap-2.5 text-[15px] leading-[23px] font-semibold text-foreground-inverse after:absolute after:-inset-x-2 after:-inset-y-[9px] after:content-[''] hover:underline";

/** "Not sure where to start?" row: three cookie favorites, on the our-story tile tints. */
const picks = [
  { slug: "red-velvet", bg: "bg-tint-salmon" },
  { slug: "double-chocolate", bg: "bg-tint-mustard" },
  { slug: "white-chocolate-almond", bg: "bg-tint-lavender" },
] as const;

/** pen: FAQ (ouetk). */
export default async function FaqPage() {
  const [t, locale, settings, menu] = await Promise.all([
    getMessages(faqMessages),
    getLocale(),
    getStoreSettings(),
    getMenu(),
  ]);

  // Exactly what checkout offers right now: store settings plus the gateway's active channels.
  const { methods: available } = await getPaymentOptions(settings);
  const groups = PAYMENT_GROUPS.map((group) => ({ key: group.key, methods: group.methods.filter((m) => available.includes(m)) })).filter(
    (group) => group.methods.length > 0,
  );
  const has = (key: string) => groups.some((group) => group.key === key);
  const methods: string[] = [];
  if (has("va")) methods.push(t.payments.va);
  if (has("qris")) methods.push(t.payments.qris);
  if (has("ewallet")) methods.push(t.payments.ewallet);
  const list = (items: string[], word: string) =>
    items.length > 1 ? `${items.slice(0, -1).join(", ")}${locale === "id" && items.length > 2 ? "," : ""} ${word} ${items.at(-1)}` : (items[0] ?? "");
  const payments = list(methods, t.payments.or);

  // Same groups and order as the checkout payment step.
  const detail = groups.map((group) => {
    const names = group.methods.map((m) => paymentMethodInfo[m].name.replace(/ Virtual Account$/, ""));
    if (group.key === "ewallet") return t.paymentsDetail.ewallet(list(names, t.payments.or));
    if (group.key === "va") return t.paymentsDetail.va(names.slice(0, PRIMARY_VA_COUNT).join(", "), names.length > PRIMARY_VA_COUNT);
    if (group.key === "retail") return t.paymentsDetail.retail(list(names, t.payments.or));
    return t.payments.qris;
  });

  const products = toShopCategories(menu, locale).flatMap((c) => c.products);
  const picked = picks.flatMap((pick) => {
    const product = products.find((p) => p.slug === pick.slug);
    return product ? [{ ...pick, product, review: t.picks.reviews[pick.slug] }] : [];
  });

  const productsIn = (slug: string) => menu.find((c) => c.slug === slug)?.products ?? [];
  const brownieSizes = new Set(productsIn("brownies").flatMap((p) => p.variants.map((v) => v.name)));
  // "20 × 20 cm (serves 10–16)"; a size added in the admin has no serving note.
  const sized = [...brownieSizes].map((name) => {
    const serves = brownieServings[name]?.[locale].toLowerCase();
    return serves ? `${name} (${serves})` : name;
  });

  const facts: FaqFacts = {
    address: settings.address,
    hours: formatOpeningHours(settings, locale),
    opensAt: settings.opensAt,
    delivery: settings.deliveryEnabled,
    pickup: settings.pickupEnabled,
    deliveryFee: formatRupiah(settings.deliveryFee),
    deliveryMaxKm: settings.deliveryMaxKm,
    email: settings.email,
    payments,
    paymentsDetail: list(detail, t.payments.or),
    counts: {
      cookies: productsIn("soft-cookies").length,
      brownieSizes: brownieSizes.size,
      tiramisu: productsIn("tiramisu").length,
    },
    names: {
      cookies: list(productsIn("soft-cookies").map((p) => p.name), t.and),
      brownieSizes: list(sized, t.and),
      tiramisu: list(productsIn("tiramisu").map((p) => p.name.replace(/ Tiramisu$/, "")), t.and),
    },
  };

  return (
    <>
      <section className="section-y grid w-full grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-x-24 lg:px-16">
        {/* Heading and contact card: stacked in the left column at lg and sticky beside the long list; below lg the
            wrapper dissolves so the contact card falls after the questions. */}
        <div className="contents lg:sticky lg:top-[88px] lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:gap-8 lg:self-start">
          <div className="order-1 flex flex-col gap-5">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="type-page font-display text-balance font-bold text-foreground">{t.title}</h1>
          </div>
          <div className="order-3 flex flex-col gap-3.5 rounded-m bg-surface-inverse [--focus-ring:var(--white)] p-6 lg:p-7">
            <h2 className="font-display text-2xl leading-[26px] font-bold text-foreground-inverse">{t.contactTitle}</h2>
            <div className="flex flex-col gap-[18px]">
              <a href={`mailto:${settings.email}`} className={contactLink}>
                <Mail className="size-[18px] shrink-0 text-highlight" aria-hidden />
                <span className="break-all">{settings.email}</span>
              </a>
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className={contactLink}>
                <Phone className="size-[18px] shrink-0 text-highlight" aria-hidden />
                {settings.phone}
              </a>
              <a
                href={whatsappUrl(settings.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLink}
              >
                <MessageCircle className="size-[18px] shrink-0 text-highlight" aria-hidden />
                {t.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <div className="order-2 flex min-w-0 flex-col gap-10 lg:col-start-2 lg:row-start-1 lg:gap-12">
          {t.groups.map((group, gi) => (
            <div key={group.label} className="flex flex-col">
              <h2 className="font-mono text-[13px] leading-5 font-semibold tracking-[1px] text-muted-foreground">
                {group.label}
              </h2>
              {group.items.map((item, ii) => (
                <AccordionItem
                  key={item.q}
                  question={item.q}
                  defaultOpen={gi === 0 && ii === 0}
                  openStyle="minus"
                  questionClassName="leading-[28px] text-balance"
                >
                  {item.a(facts)}
                </AccordionItem>
              ))}
            </div>
          ))}
        </div>
      </section>

      {picked.length ? (
        <section className="flex w-full flex-col gap-8 px-4 pb-12 sm:px-8 lg:gap-10 lg:px-16 lg:pb-20" aria-labelledby="faq-picks">
          <div className="flex w-full flex-col items-start gap-6 pt-12 shadow-[inset_0_1px_0_var(--border-subtle)] sm:flex-row sm:items-end sm:justify-between sm:gap-12 lg:pt-14">
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <h2
                id="faq-picks"
                className="type-section font-display text-balance font-bold text-foreground"
              >
                {t.picks.title}
              </h2>
              <p className="max-w-[560px] text-balance text-base leading-normal text-muted-foreground lg:text-lg">{t.picks.sub}</p>
            </div>
            <div className="shrink-0">
              <ArrowLink href="/menu">{t.picks.link}</ArrowLink>
            </div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {picked.map(({ slug, bg, product, review }) => (
              <article key={slug} className={cn("group/pick relative flex items-center gap-4 rounded-m p-3 md:flex-col md:items-stretch md:gap-6 md:p-5", bg)}>
                <div className={cn(photoFrame, "size-24 shrink-0 md:h-[240px] md:w-full")}>
                  <Image
                    src={product.imageUrl}
                    alt=""
                    fill
                    quality={100}
                    sizes="(min-width: 768px) 33vw, 96px"
                    className="object-cover transition-[scale] duration-300 ease-out group-hover/pick:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover/pick:scale-100"
                  />
                </div>
                <figure className="hidden flex-1 flex-col gap-3 md:flex">
                  <blockquote className="font-display text-[20px] leading-[27px] font-medium text-pretty text-foreground lg:text-[22px] lg:leading-[29px]">
                    <p>“{review.quote}”</p>
                  </blockquote>
                  <figcaption className="font-mono text-[13px] leading-5 font-semibold text-muted-foreground">
                    {review.name} · {review.area}
                  </figcaption>
                </figure>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-3 md:flex-none md:items-baseline md:gap-4 md:pt-4 md:pb-2 md:shadow-[inset_0_1px_0_var(--border-divider)]">
                  <div className="flex min-w-0 flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4 md:flex-1">
                    <h3 className="font-display text-[20px] leading-[24px] font-bold text-foreground md:text-[22px] md:leading-[25px]">
                      <Link
                        href={`/menu/${slug}`}
                        className="after:absolute after:inset-0 after:rounded-m after:content-[''] hover:underline"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="shrink-0 text-[17px] leading-[21px] font-bold text-foreground">
                      {product.variants.length > 1
                        ? t.picks.from(formatRupiah(product.fromPrice))
                        : formatRupiah(product.fromPrice)}
                    </p>
                  </div>
                  <ArrowRight className="size-5 shrink-0 text-foreground md:hidden" aria-hidden />
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

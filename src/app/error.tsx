"use client";

import Image from "next/image";
import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { useMessages } from "@/i18n/client";
import { commonMessages } from "@/i18n/messages/common";

/**
 * Error boundary for the storefront, checkout and sign-in pages (admin has its own, in its shell). It
 * replaces their chrome, so it needs nothing from the server: most often the connection just dropped.
 */
export default function SiteError({ error, retry }: { error: unknown; retry: () => void }) {
  const t = useMessages(commonMessages).error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex w-full flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center sm:px-8">
      {/* Same props as the header's badge: that copy is already in the browser, so it shows while offline. */}
      <Image
        src="/images/site/logo-badge.png"
        alt="Droolbites"
        width={48}
        height={48}
        quality={100}
        loading="eager"
        className="size-12 rounded-pill object-cover"
      />
      <div role="alert" className="flex flex-col items-center gap-4">
        <h1 className="type-page font-display text-balance font-bold text-foreground">{t.title}</h1>
        <p className="max-w-[560px] text-balance text-[17px] leading-[1.53] text-muted-foreground">{t.sub}</p>
      </div>
      <div className="flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
        <Button onClick={() => retry()} className="w-full max-w-[280px] sm:w-auto">
          {t.retry}
        </Button>
        <ButtonLink href="/" variant="secondary" className="w-full max-w-[280px] sm:w-auto">
          {t.home}
        </ButtonLink>
      </div>
    </main>
  );
}

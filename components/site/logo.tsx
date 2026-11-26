import Image from "next/image";
import Link from "next/link";

import { getContent } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** The wordmark, swapped for the light-on-dark artwork in dark mode. */
export function Logo({ locale, className }: { locale: Locale; className?: string }) {
  const { ui } = getContent(locale);
  return (
    <Link
      href={localePath(locale, "/")}
      aria-label={ui.logoAria}
      className={cn("inline-flex shrink-0 items-center rounded-md", className)}
    >
      <Image
        src="/brand/logo.png"
        alt=""
        width={733}
        height={237}
        priority
        className="h-full w-auto dark:hidden"
      />
      <Image
        src="/brand/logo-dark.png"
        alt=""
        width={733}
        height={237}
        priority
        className="hidden h-full w-auto dark:block"
      />
    </Link>
  );
}

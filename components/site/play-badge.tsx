import { PlayIcon } from "@/components/site/icons";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Store badge linking to the app's Google Play listing. */
export function PlayBadge({
  locale,
  className,
  tone = "default",
}: {
  locale: Locale;
  className?: string;
  tone?: "default" | "inverse";
}) {
  const { site, ui } = getContent(locale);
  return (
    <a
      href={site.playStore}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.playBadge.aria}
      className={cn(
        "inline-flex h-14 items-center gap-3 rounded-xl border ps-4 pe-5 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        tone === "default" && "border-foreground/15 bg-foreground text-background",
        tone === "inverse" && "border-white/20 bg-white text-[#164e49]",
        className,
      )}
    >
      <PlayIcon className="size-6 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className="text-xs opacity-80">{ui.playBadge.lead}</span>
        <span className="ltr-iso text-start text-lg font-medium" lang="en">
          Google Play
        </span>
      </span>
    </a>
  );
}

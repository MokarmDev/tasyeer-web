"use client";

import { Languages, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getContent } from "@/content";
import { basePath, localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string, home: string) {
  if (href === home) return pathname === home || pathname === home.replace(/\/$/, "");
  return pathname.startsWith(href.replace(/\/$/, ""));
}

/** Link to the same page in the other language. */
function LanguageSwitch({ locale, pathname, className }: { locale: Locale; pathname: string; className?: string }) {
  const { ui } = getContent(locale);
  const other: Locale = locale === "ar" ? "en" : "ar";
  return (
    <Button asChild variant="ghost" className={className}>
      <Link href={localePath(other, basePath(pathname))} hrefLang={other} lang={other} aria-label={ui.switchLanguage.aria}>
        <Languages className="size-5" aria-hidden />
        <span>{ui.switchLanguage.label}</span>
      </Link>
    </Button>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const { nav, ui } = getContent(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const home = localePath(locale, "/");
  const support = localePath(locale, "/support/");
  const terms = localePath(locale, "/terms/");

  return (
    <header className="sticky top-0 z-40 px-2 pt-2 sm:px-3 sm:pt-3">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {ui.skipToContent}
      </a>
      {/* A floating bar, like the app's cards: white, hairline border, soft blur. */}
      <div className="mx-auto flex h-16 max-w-[73rem] items-center gap-3 rounded-2xl border border-border bg-card/85 ps-4 pe-2 shadow-[0_8px_24px_-16px_rgb(22_78_73/0.35)] backdrop-blur-md supports-[backdrop-filter]:bg-card/70 dark:shadow-none">
        <Logo locale={locale} className="h-9" />

        <nav aria-label={ui.mainNav} className="ms-4 hidden lg:block">
          <ul className="flex items-center gap-1 rounded-xl bg-muted/70 p-1">
            {nav.map((item) => {
              const active = isActive(pathname, item.href, home);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-10 items-center rounded-lg px-4 text-[0.95rem] font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground",
                      active && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1">
          <LanguageSwitch locale={locale} pathname={pathname} className="hidden px-3 sm:inline-flex" />
          <ThemeToggle locale={locale} />
          <Button asChild className="hidden sm:inline-flex">
            <Link href={support}>{ui.contactUs}</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={ui.openMenu}>
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side={locale === "ar" ? "right" : "left"}
              className="w-[85vw] max-w-sm overscroll-contain bg-background p-0"
            >
              <SheetHeader className="border-b px-5 py-4">
                <SheetTitle className="text-start text-base">{ui.menu}</SheetTitle>
                <SheetDescription className="sr-only">{ui.menuDescription}</SheetDescription>
              </SheetHeader>
              <nav aria-label={ui.mobileNav} className="px-3">
                <ul className="flex flex-col">
                  {nav.map((item) => {
                    const active = isActive(pathname, item.href, home);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-12 items-center rounded-lg px-3 text-lg transition-colors hover:bg-accent",
                            active && "bg-primary font-medium text-primary-foreground hover:bg-primary",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link
                      href={terms}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center rounded-lg px-3 text-lg transition-colors hover:bg-accent"
                    >
                      {ui.terms}
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="mt-auto space-y-2 border-t p-5">
                <LanguageSwitch locale={locale} pathname={pathname} className="h-12 w-full border text-base" />
                <Button asChild size="lg" className="w-full">
                  <Link href={support} onClick={() => setOpen(false)}>
                    {ui.contactUs}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

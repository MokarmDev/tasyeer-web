"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { PhoneFrame } from "@/components/site/phone-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getContent } from "@/content";
import { dirOf, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * App screens as a numbered list (the tabs) beside the phone (the panel).
 * The active item opens to show its description; arrows step through them.
 */
export function ScreenshotsTabs({ locale }: { locale: Locale }) {
  const { screenTabs, ui } = getContent(locale);
  const t = ui.screens;
  const [active, setActive] = useState<string>(screenTabs[0].id);
  const index = Math.max(
    0,
    screenTabs.findIndex((tab) => tab.id === active),
  );
  const step = (by: number) => setActive(screenTabs[(index + by + screenTabs.length) % screenTabs.length].id);
  const num = (n: number) => n.toLocaleString(locale === "ar" ? "ar-u-nu-latn" : "en");

  return (
    <section aria-labelledby="screens-title" className="overflow-hidden py-14 md:py-20">
      <div className="container-page">
        <SectionHeading id="screens-title" title={t.title} lead={ui.screensInArabic || undefined} />

        <Tabs
          value={active}
          onValueChange={setActive}
          dir={dirOf(locale)}
          orientation="vertical"
          className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_minmax(0,20rem)] md:gap-14"
        >
          <TabsList aria-label={t.aria} className="h-auto w-full flex-col items-stretch gap-2 bg-transparent p-0">
            {screenTabs.map((tab, i) => {
              const on = tab.id === active;
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    "h-auto w-full flex-none items-start justify-start gap-4 rounded-xl border bg-card p-4 text-start whitespace-normal shadow-none transition-colors md:p-5",
                    "hover:border-primary/40 data-active:border-primary data-active:bg-card data-active:shadow-none dark:data-active:border-primary dark:data-active:bg-card",
                    "after:hidden",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "ltr-iso flex size-9 flex-none items-center justify-center rounded-full text-base font-bold transition-colors",
                      on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {num(i + 1)}
                  </span>
                  <span className="block min-w-0">
                    <span className={cn("block text-sm font-medium", on ? "text-primary" : "text-muted-foreground")}>
                      {tab.label}
                    </span>
                    <span className="mt-0.5 block text-lg font-bold text-foreground md:text-xl">{tab.title}</span>
                    {on && (
                      <motion.span
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="block overflow-hidden"
                      >
                        <span className="block pt-2 text-base leading-relaxed font-normal text-muted-foreground md:text-[1.05rem]">
                          {tab.body}
                        </span>
                      </motion.span>
                    )}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <div className="relative mx-auto w-full max-w-[19rem] md:row-start-1 md:col-start-2">
            {/* Mint glow behind the phone, like the app's page background. */}
            <div
              aria-hidden
              className="absolute inset-x-[-20%] top-[8%] bottom-[12%] -z-10 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-xl"
            />
            {screenTabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="outline-none">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <PhoneFrame screen={tab.screen} />
                </motion.div>
              </TabsContent>
            ))}

            <div className="mt-5 flex items-center justify-center gap-3">
              <Button variant="outline" size="icon" className="size-11 rounded-full bg-card" onClick={() => step(-1)} aria-label={t.prev}>
                <ChevronRight className="size-5 ltr:-scale-x-100" aria-hidden />
              </Button>
              <p className="min-w-16 text-center text-sm font-medium text-muted-foreground" aria-live="polite">
                <span className="ltr-iso">{num(index + 1)}</span> {t.of} <span className="ltr-iso">{num(screenTabs.length)}</span>
              </p>
              <Button variant="outline" size="icon" className="size-11 rounded-full bg-card" onClick={() => step(1)} aria-label={t.next}>
                <ChevronLeft className="size-5 ltr:-scale-x-100" aria-hidden />
              </Button>
            </div>
          </div>
        </Tabs>
      </div>
    </section>
  );
}

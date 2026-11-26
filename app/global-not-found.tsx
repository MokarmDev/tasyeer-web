import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Tag } from "@/components/site/tag";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content";
import { arabic } from "@/lib/fonts";
import "./globals.css";

// One 404 page for both locales (the site has a root layout per locale), so it
// carries both languages.

const ar = getContent("ar").ui.notFound;
const en = getContent("en").ui.notFound;

export const metadata: Metadata = {
  metadataBase: new URL(getContent("ar").site.url),
  title: `${ar.metaTitle} | ${en.metaTitle}`,
};

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={arabic.variable}>
      <body>
        <main className="relative overflow-hidden">
          <div aria-hidden className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="container-page relative flex min-h-[80vh] flex-col items-center justify-center py-20 text-center">
            <Tag>
              <span className="ltr-iso">404</span>
            </Tag>
            <h1 className="mt-6 text-[clamp(2rem,5vw,3rem)] font-bold">{ar.title}</h1>
            <p className="mt-3 max-w-md text-lg text-muted-foreground">{ar.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/">
                  {ar.home}
                  <ArrowLeft data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent">
                <Link href="/support/">{ar.support}</Link>
              </Button>
            </div>

            <div lang="en" dir="ltr" className="mt-14 border-t pt-10">
              <p className="text-xl font-bold">{en.title}</p>
              <p className="mt-2 max-w-md text-muted-foreground">{en.body}</p>
              <Link href="/en/" className="mt-4 inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">
                {en.home}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

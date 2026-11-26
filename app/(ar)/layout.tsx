import { SiteShell } from "@/components/site/site-shell";
import { rootMetadata } from "@/lib/metadata";
import "../globals.css";

export { viewport } from "@/lib/metadata";
export const metadata = rootMetadata("ar");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}

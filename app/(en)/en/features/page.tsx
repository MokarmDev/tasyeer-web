import { FeaturesPage, featuresMetadata } from "@/components/pages/features";

export const metadata = featuresMetadata("en");

export default function Page() {
  return <FeaturesPage locale="en" />;
}

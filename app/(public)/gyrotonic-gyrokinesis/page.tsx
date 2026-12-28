import { GyrotonicPage as GyrotonicPageContent } from "@/components/public/gyrotonic/GyrotonicPage";
import { createSeoMetadata } from "@/seo/createSeoMetadata";

export const metadata = createSeoMetadata({
  title: "Gyrotonic & Gyrokinesis",
  subtitle: "Movimento fluido e consapevole a Rapallo.",
  excerpt:
    "Scopri Gyrotonic con attrezzature e Gyrokinesis a corpo libero: due pratiche di movimento fluido a Rapallo.",
  path: "/gyrotonic-gyrokinesis",
});

export default function GyrotonicPage() {
  return <GyrotonicPageContent />;
}

import { PilatesPage as PilatesPageContent } from "@/components/public/pilates/PilatesPage";
import { createSeoMetadata } from "@/seo/createSeoMetadata";

export const metadata = createSeoMetadata({
  title: "Pilates",
  subtitle: "Pilates posturale e attrezzi a Rapallo.",
  excerpt:
    "Scopri le lezioni di Pilates posturale a corpo libero e con Reformer, Cadillac e Barrel a Rapallo.",
  path: "/pilates",
});

export default function PilatesPage() {
  return <PilatesPageContent />;
}

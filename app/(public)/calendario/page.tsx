import { connection } from "next/server";
import { CalendarioPage as CalendarioPageContent } from "@/components/public/calendario/CalendarioPage";
import { createSeoMetadata } from "@/seo/createSeoMetadata";

export const metadata = createSeoMetadata({
  title: "Calendario",
  subtitle: "Consulta le disponibilità delle lezioni di Pilates di gruppo.",
  excerpt:
    "Consulta il calendario delle lezioni di Pilates di gruppo e chiama lo studio per riservare un posto.",
  path: "/calendario",
});

export default async function CalendarioPage() {
  // The calendar's initial month must reflect the visit date, not the build date.
  await connection();
  return <CalendarioPageContent />;
}

import Box from "@mui/material/Box";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { createSeoMetadata } from "@/seo/createSeoMetadata";

export const metadata = createSeoMetadata({
  title: "Cookie Policy",
  description: "Informazioni sui cookie e sulla gestione del consenso nel sito Pilates Postural.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <AppSection>
      <AppContainer maxWidth="md">
        <Box
          component="article"
          sx={{
            "& h1": { fontSize: { xs: "2.5rem", md: "3.5rem" }, lineHeight: 1.1, mb: 2 },
            "& h2": { fontSize: { xs: "1.5rem", md: "1.75rem" }, fontWeight: 600, mt: 6, mb: 2 },
            "& h3": { fontSize: "1.15rem", fontWeight: 600, mt: 3, mb: 1.5 },
            "& p": { color: "text.secondary", lineHeight: 1.85, mb: 2 },
            "& ul": { color: "text.secondary", pl: 3, mb: 3 },
            "& li": { lineHeight: 1.8, mb: 0.75 },
            "& a": { color: "primary.main", textUnderlineOffset: "0.2em" },
          }}
        >
          <Box sx={{ borderBottom: "1px solid", borderColor: "divider", mb: 5, pb: 3 }}>
            <h1>Cookie Policy</h1>
          </Box>
          <p>Ultimo aggiornamento: [data]</p>
          <p>I cookie sono piccoli file di testo che possono essere memorizzati sul dispositivo dell&apos;utente durante la navigazione.</p>
          <h2>Cookie tecnici</h2>
          <p>Il sito può utilizzare strumenti di memorizzazione strettamente necessari al proprio funzionamento e alla gestione delle preferenze relative ai cookie.</p>
          <p>Tali strumenti non richiedono il consenso dell&apos;utente.</p>
          <h2>Cookie di terze parti</h2>
          <p>Il sito non utilizza autonomamente cookie pubblicitari, di profilazione o di analisi statistica.</p>
          <p>L&apos;integrazione di Google Maps può comportare l&apos;utilizzo di cookie e tecnologie di terze parti.</p>
          <p>Le caratteristiche, le finalità e la durata di conservazione dei cookie effettivamente utilizzati sono riportate di seguito:</p>
          <p>[Elenco dei cookie rilevati, relative finalità e durata]</p>
          <p>Ulteriori informazioni sono disponibili nell&apos;<a href="https://policies.google.com/technologies/cookies?hl=it">informativa sui cookie di Google</a>.</p>
          <h2>Gestione del consenso</h2>
          <p>L&apos;utente può scegliere se autorizzare il caricamento dei contenuti esterni e può modificare o revocare il proprio consenso in qualsiasi momento attraverso le impostazioni dei cookie disponibili sul sito.</p>
          <p>L&apos;utente può inoltre gestire o eliminare i cookie attraverso le impostazioni del proprio browser.</p>
        </Box>
      </AppContainer>
    </AppSection>
  );
}

import Box from "@mui/material/Box";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { createSeoMetadata } from "@/seo/createSeoMetadata";

export const metadata = createSeoMetadata({
  title: "Note Legali",
  description: "Informazioni legali, contatti e dati fiscali di Pilates Postural.",
  path: "/note-legali",
});

export default function NoteLegaliPage() {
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
            <h1>Note Legali</h1>
          </Box>
          <h2>Titolare del sito e dell’attività</h2>
          <p>Pilates Postural – [Nome e cognome del titolare]</p>

          <h2>Sede dell’attività</h2>
          <p>[Via, numero civico, CAP, città]</p>

          <h2>Contatti</h2>
          <p>E-mail: [indirizzo e-mail]<br />Telefono: [numero di telefono]</p>

          <h2>Dati fiscali</h2>
          <p>Partita IVA: [numero]<br />Registro delle Imprese / REA: [se applicabile]</p>
        </Box>
      </AppContainer>
    </AppSection>
  );
}

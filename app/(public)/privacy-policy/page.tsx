import Box from "@mui/material/Box";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { createSeoMetadata } from "@/seo/createSeoMetadata";

export const metadata = createSeoMetadata({
  title: "Privacy & Cookie Policy",
  description: "Informativa sul trattamento dei dati personali e sui cookie del sito Pilates Postural.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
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
            <h1>Privacy &amp; Cookie Policy</h1>
          </Box>
          <p>Ultimo aggiornamento: [data]</p>
          <p>La presente informativa descrive le modalità di trattamento dei dati personali degli utenti che visitano il sito web di Pilates Postural, ai sensi del Regolamento (UE) 2016/679 (GDPR) e della normativa italiana vigente in materia di protezione dei dati personali.</p>
          <h2>1. Titolare del trattamento</h2>
          <p>Il titolare del trattamento dei dati personali è:</p>
          <p><strong>[Nome e cognome o ragione sociale]</strong><br />Pilates Postural<br />Sede: [indirizzo completo]<br />Partita IVA: [partita IVA]<br />E-mail: [indirizzo e-mail]</p>
          <h2>2. Tipologie di dati trattati</h2>
          <h3>Dati di navigazione</h3>
          <p>Durante la navigazione, i sistemi informatici necessari al funzionamento del sito possono acquisire alcuni dati tecnici, tra cui:</p>
          <ul>
            <li>Indirizzo IP.</li>
            <li>Tipologia di browser e dispositivo.</li>
            <li>Sistema operativo.</li>
            <li>Data e ora di accesso.</li>
            <li>Informazioni tecniche relative alle richieste effettuate al server.</li>
          </ul>
          <p>Questi dati sono utilizzati per garantire il funzionamento, la sicurezza e la disponibilità del sito.</p>
          <h3>Dati forniti volontariamente dall&apos;utente</h3>
          <p>Quando l&apos;utente contatta lo studio o invia una richiesta di prenotazione, possono essere trattati i seguenti dati:</p>
          <ul>
            <li>Nome e cognome.</li>
            <li>Indirizzo e-mail.</li>
            <li>Numero di telefono, se fornito.</li>
            <li>Informazioni relative alla richiesta di contatto o prenotazione.</li>
          </ul>
          <h2>3. Finalità e basi giuridiche del trattamento</h2>
          <p>I dati personali sono trattati per le seguenti finalità:</p>
          <ul>
            <li>Garantire il corretto funzionamento e la sicurezza del sito, sulla base del legittimo interesse del titolare.</li>
            <li>Rispondere alle richieste di informazioni e di contatto, nonché gestire le richieste di prenotazione, nell&apos;ambito di misure precontrattuali o dell&apos;esecuzione di un contratto.</li>
            <li>Adempiere agli eventuali obblighi previsti dalla legge.</li>
            <li>Consentire la visualizzazione di contenuti esterni, come Google Maps, sulla base del consenso dell&apos;utente.</li>
          </ul>
          <p>Il sito non utilizza i dati personali degli utenti per attività proprie di profilazione pubblicitaria.</p>
          <h2>4. Servizi di terze parti</h2>
          <h3>Google Maps</h3>
          <p>Il sito integra il servizio Google Maps, fornito da Google, per consentire agli utenti di visualizzare la posizione geografica dello studio.</p>
          <p>L&apos;attivazione della mappa può comportare la trasmissione a Google di dati personali, quali l&apos;indirizzo IP, le informazioni relative al dispositivo e al browser, nonché l&apos;utilizzo di cookie e tecnologie analoghe.</p>
          <p>La mappa viene caricata soltanto previo consenso dell&apos;utente. Il mancato consenso non impedisce la consultazione delle altre sezioni del sito.</p>
          <p>Per ulteriori informazioni sul trattamento dei dati da parte di Google:</p>
          <ul>
            <li><a href="https://policies.google.com/privacy?hl=it">Informativa sulla privacy di Google</a></li>
            <li><a href="https://policies.google.com/technologies/cookies?hl=it">Informativa sui cookie di Google</a></li>
          </ul>
          <h3>Cal.com</h3>
          <p>Il sito utilizza Cal.com per la gestione delle richieste di prenotazione delle lezioni.</p>
          <p>I dati personali forniti dall&apos;utente durante la richiesta di prenotazione vengono trattati per consentire allo studio di gestire gli appuntamenti e comunicare con l&apos;utente.</p>
          <p>Cal.com opera come responsabile del trattamento per i dati relativi alle prenotazioni, secondo il proprio accordo sul trattamento dei dati personali.</p>
          <p>Per ulteriori informazioni:</p>
          <ul>
            <li><a href="https://cal.com/privacy">Informativa sulla privacy di Cal.com</a></li>
            <li><a href="https://cal.com/dpa">Data Processing Agreement</a></li>
          </ul>
          <h2>5. Cookie Policy</h2>
          <p>I cookie sono piccoli file di testo che possono essere memorizzati sul dispositivo dell&apos;utente durante la navigazione.</p>
          <h3>Cookie tecnici</h3>
          <p>Il sito può utilizzare strumenti di memorizzazione strettamente necessari al proprio funzionamento e alla gestione delle preferenze relative ai cookie.</p>
          <p>Tali strumenti non richiedono il consenso dell&apos;utente.</p>
          <h3>Cookie di terze parti</h3>
          <p>Il sito non utilizza autonomamente cookie pubblicitari, di profilazione o di analisi statistica.</p>
          <p>L&apos;integrazione di Google Maps può comportare l&apos;utilizzo di cookie e tecnologie di terze parti.</p>
          <p>Le caratteristiche, le finalità e la durata di conservazione dei cookie effettivamente utilizzati sono riportate di seguito:</p>
          <p>[Elenco dei cookie rilevati, relative finalità e durata]</p>
          <p>Ulteriori informazioni sono disponibili nell&apos;informativa sui cookie di Google.</p>
          <h3>Gestione del consenso</h3>
          <p>L&apos;utente può scegliere se autorizzare il caricamento dei contenuti esterni e può modificare o revocare il proprio consenso in qualsiasi momento attraverso le impostazioni dei cookie disponibili sul sito.</p>
          <p>L&apos;utente può inoltre gestire o eliminare i cookie attraverso le impostazioni del proprio browser.</p>
          <h2>6. Conservazione dei dati</h2>
          <p>I dati personali vengono conservati per il tempo necessario al perseguimento delle finalità per le quali sono stati raccolti.</p>
          <p>In particolare:</p>
          <ul>
            <li>Dati tecnici di navigazione: [periodo di conservazione].</li>
            <li>Dati relativi alle richieste di informazioni: [periodo di conservazione].</li>
            <li>Dati relativi alle prenotazioni: [periodo di conservazione].</li>
            <li>Dati soggetti a obblighi legali: per il periodo previsto dalla normativa applicabile.</li>
          </ul>
          <h2>7. Destinatari dei dati</h2>
          <p>I dati personali possono essere trattati dal titolare, dal personale autorizzato e dai fornitori di servizi necessari al funzionamento del sito e alla gestione delle richieste degli utenti.</p>
          <p>Tra questi rientrano:</p>
          <ul>
            <li>[Fornitore di hosting].</li>
            <li>[Fornitore del servizio e-mail].</li>
            <li>Google, per il servizio Google Maps.</li>
            <li>Cal.com, per la gestione delle prenotazioni.</li>
          </ul>
          <p>I dati possono inoltre essere comunicati alle autorità competenti nei casi previsti dalla legge.</p>
          <h2>8. Trasferimento dei dati al di fuori dello Spazio Economico Europeo</h2>
          <p>L&apos;utilizzo di servizi esterni, quali Google Maps e Cal.com, può comportare il trattamento di dati personali in paesi situati al di fuori dello Spazio Economico Europeo.</p>
          <p>Tali trasferimenti avvengono nel rispetto degli articoli 44 e seguenti del GDPR, mediante i meccanismi applicabili, tra cui decisioni di adeguatezza e clausole contrattuali standard.</p>
          <p>Ulteriori informazioni sulle garanzie applicate sono disponibili nelle informative dei rispettivi fornitori oppure possono essere richieste al titolare del trattamento.</p>
          <h2>9. Diritti dell&apos;utente</h2>
          <p>Ai sensi degli articoli 15-22 del GDPR, l&apos;utente ha il diritto, nei casi previsti dalla legge, di:</p>
          <ul>
            <li>Accedere ai propri dati personali.</li>
            <li>Richiedere la rettifica o la cancellazione dei dati.</li>
            <li>Richiedere la limitazione del trattamento.</li>
            <li>Opporsi al trattamento.</li>
            <li>Richiedere la portabilità dei dati.</li>
            <li>Revocare il consenso precedentemente prestato, senza pregiudicare la liceità del trattamento effettuato prima della revoca.</li>
          </ul>
          <p>Per esercitare tali diritti è possibile contattare il titolare all&apos;indirizzo e-mail [indirizzo e-mail].</p>
          <p>L&apos;utente ha inoltre il diritto di presentare un reclamo al Garante per la protezione dei dati personali: <a href="https://www.garanteprivacy.it">www.garanteprivacy.it</a>.</p>
          <h2>10. Natura del conferimento dei dati</h2>
          <p>Il conferimento dei dati relativi alle richieste di contatto e prenotazione è volontario. La mancata comunicazione delle informazioni necessarie può tuttavia impedire allo studio di rispondere alla richiesta o gestire la prenotazione.</p>
          <p>Il consenso all&apos;utilizzo di Google Maps è facoltativo.</p>
          <p>Il sito non effettua processi decisionali automatizzati, compresa la profilazione, che producano effetti giuridici o analogamente significativi sull&apos;utente.</p>
          <h2>11. Modifiche alla presente informativa</h2>
          <p>Il titolare si riserva il diritto di aggiornare la presente informativa in caso di modifiche normative, tecniche o relative ai servizi offerti.</p>
          <p>La versione aggiornata sarà sempre disponibile su questa pagina.</p>
        </Box>
      </AppContainer>
    </AppSection>
  );
}

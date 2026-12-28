import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppButton } from "@/components/common/AppButton";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { FadeInOnScroll } from "@/components/common/FadeInOnScroll";
import { OptimizedImage } from "@/components/common/OptimizedImage";

const practices = [
  {
    number: "01",
    title: "Gyrotonic",
    subtitle: "Con la macchina",
    description:
      "Pulegge e maniglie accompagnano traiettorie circolari e tridimensionali. La resistenza si adatta al movimento, lasciando spazio alla colonna, al respiro e alla coordinazione.",
  },
  {
    number: "02",
    title: "Gyrokinesis",
    subtitle: "A corpo libero",
    description:
      "Il movimento prende forma senza macchinari, con il proprio peso corporeo, uno sgabello e un tappetino. Archi, onde e spirali si susseguono in una pratica fluida e ritmica.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Postura ed elasticità",
    description:
      "Il lavoro sulla colonna e sulle articolazioni favorisce mobilità, allineamento e una maggiore libertà di movimento.",
  },
  {
    number: "02",
    title: "Forza e coordinazione",
    description:
      "I gesti continui coinvolgono la muscolatura profonda e aiutano a sviluppare controllo, equilibrio e consapevolezza del corpo.",
  },
];

const principles = [
  {
    number: "01",
    title: "Movimento tridimensionale",
    description:
      "Archi, onde e spirali sostituiscono i movimenti lineari e coinvolgono il corpo in più direzioni.",
  },
  {
    number: "02",
    title: "Respiro ritmico",
    description:
      "Il respiro accompagna ogni gesto e dà ritmo alle sequenze, favorendo fluidità e attenzione.",
  },
  {
    number: "03",
    title: "Due modi di praticare",
    description:
      "Gyrotonic usa attrezzature con cavi e pulegge; Gyrokinesis si pratica a corpo libero, su uno sgabello e su un tappetino.",
  },
];

export function GyrotonicPage() {
  return (
    <>
      <AppSection sx={{ bgcolor: "background.default" }}>
        <AppContainer>
          <Box
            sx={{
              alignItems: "center",
              display: "grid",
              gap: { xs: 4, md: 8 },
              gridTemplateColumns: { md: "minmax(0, 1fr) minmax(0, 1fr)" },
            }}
          >
            <FadeInOnScroll>
              <Stack spacing={{ xs: 2, md: 2.5 }} sx={{ maxWidth: 620 }}>
                <Typography color="primary.main" variant="overline">
                  Movimento fluido · Rapallo
                </Typography>
                <Typography component="h1" variant="primaryTitle">
                  Gyrotonic &amp; Gyrokinesis
                </Typography>
                <Typography color="text.secondary" variant="secondarySubtitle">
                  Il movimento nasce dalla colonna e si apre nello spazio.
                  Spirali, respiro e continuità guidano due pratiche che aiutano
                  a ritrovare mobilità e presenza nel corpo.
                </Typography>
                <Box>
                  <AppButton href="/contact">Chiedi informazioni</AppButton>
                </Box>
              </Stack>
            </FadeInOnScroll>

            <FadeInOnScroll delayMs={100}>
              <Box
                sx={{
                  aspectRatio: { xs: "4 / 3", md: "5 / 6" },
                  bgcolor: "surfaceAlt.dark",
                  borderRadius: 2,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <OptimizedImage
                  src="/images/palestra/3.jpg"
                  alt="Macchina Gyrotonic nella sala dello studio a Rapallo"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: "cover", objectPosition: "19% center" }}
                />
              </Box>
            </FadeInOnScroll>
          </Box>
        </AppContainer>
      </AppSection>

      <AppSection sx={{ bgcolor: "surface.light" }}>
        <AppContainer>
          <FadeInOnScroll>
            <Box
              aria-hidden
              sx={{
                aspectRatio: "1536 / 1024",
                maskImage: "url('/images/gyrotonic.png')",
                maskPosition: "center",
                maskRepeat: "no-repeat",
                maskSize: "contain",
                maxWidth: 520,
                mb: { xs: 6, md: 9 },
                mx: "auto",
                overflow: "hidden",
                position: "relative",
                WebkitMaskImage: "url('/images/gyrotonic.png')",
                WebkitMaskPosition: "center",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskSize: "contain",
                width: { xs: "80%", sm: "50%" },
              }}
            >
              <OptimizedImage
                src="/images/palestra/3.jpg"
                alt=""
                fill
                sizes="(max-width: 599px) 80vw, 520px"
                style={{ objectFit: "cover", objectPosition: "19% center" }}
              />
            </Box>
          </FadeInOnScroll>

          <FadeInOnScroll>
            <Stack spacing={1.5} sx={{ maxWidth: 770, mb: { xs: 5, md: 7 } }}>
              <Typography color="primary.main" variant="overline">
                Le due pratiche
              </Typography>
              <Typography component="h2" variant="sectionTitle">
                La stessa idea di movimento, due modi di viverla.
              </Typography>
              <Typography color="text.secondary" variant="secondarySubtitle">
                Entrambe seguono movimenti fluidi e circolari, con un&apos;attenzione
                particolare alla colonna vertebrale e al respiro.
              </Typography>
            </Stack>
          </FadeInOnScroll>

          <Box
            sx={{
              display: "grid",
              gap: { xs: 2, md: 3 },
              gridTemplateColumns: { md: "repeat(2, minmax(0, 1fr))" },
            }}
          >
            {practices.map((practice, index) => (
              <FadeInOnScroll delayMs={index * 100} key={practice.title}>
                <Stack
                  component="article"
                  spacing={2}
                  sx={{
                    bgcolor: "surfaceAlt.main",
                    borderRadius: 2,
                    height: "100%",
                    p: { xs: 3.5, sm: 5, md: 6 },
                  }}
                >
                  <Typography color="primary.main" variant="overline">
                    {practice.number} / {practice.subtitle}
                  </Typography>
                  <Typography component="h3" variant="h3">
                    {practice.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {practice.description}
                  </Typography>
                </Stack>
              </FadeInOnScroll>
            ))}
          </Box>
        </AppContainer>
      </AppSection>

      <AppSection sx={{ bgcolor: "background.paper", color: "common.white" }}>
        <AppContainer>
          <Box
            sx={{
              display: "grid",
              gap: { xs: 5, md: 8 },
              gridTemplateColumns: { md: "minmax(0, 0.8fr) minmax(0, 1.2fr)" },
            }}
          >
            <FadeInOnScroll>
              <Stack spacing={2} sx={{ maxWidth: 500 }}>
                <Typography color="surfaceAlt.light" variant="overline">
                  Cosa cambia nel corpo
                </Typography>
                <Typography component="h2" variant="sectionTitle">
                  Più spazio per muoversi.
                </Typography>
                <Typography color="surfaceAlt.light" variant="secondarySubtitle">
                  Un lavoro che unisce mobilità, forza e attenzione al respiro,
                  seguendo le possibilità di ogni persona.
                </Typography>
              </Stack>
            </FadeInOnScroll>

            <FadeInOnScroll delayMs={100}>
              <Stack
                spacing={0}
                sx={{ borderBlock: "1px solid rgba(255,255,255,0.32)" }}
              >
                {benefits.map((benefit, index) => (
                  <Stack
                    key={benefit.title}
                    spacing={1.5}
                    sx={{
                      borderBottom:
                        index < benefits.length - 1
                          ? "1px solid rgba(255,255,255,0.32)"
                          : "none",
                      py: 3.5,
                    }}
                  >
                    <Typography color="surfaceAlt.light" variant="overline">
                      {benefit.number}
                    </Typography>
                    <Typography component="h3" variant="h4">
                      {benefit.title}
                    </Typography>
                    <Typography color="surfaceAlt.light">
                      {benefit.description}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </FadeInOnScroll>
          </Box>
        </AppContainer>
      </AppSection>

      <AppSection sx={{ bgcolor: "background.default" }}>
        <AppContainer>
          <Box
            sx={{
              alignItems: "center",
              display: "grid",
              gap: { xs: 5, md: 9 },
              gridTemplateColumns: { md: "minmax(0, 1fr) minmax(0, 1fr)" },
            }}
          >
            <FadeInOnScroll>
              <Box
                sx={{
                  aspectRatio: { xs: "4 / 3", md: "5 / 6" },
                  borderRadius: 2,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <OptimizedImage
                  src="/images/palestra/1.jpg"
                  alt="Attrezzatura Gyrotonic nella sala dello studio"
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: "cover", objectPosition: "12% center" }}
                />
              </Box>
            </FadeInOnScroll>

            <FadeInOnScroll delayMs={100}>
              <Stack spacing={3}>
                <Stack spacing={1.5}>
                  <Typography color="primary.main" variant="overline">
                    Il metodo
                  </Typography>
                  <Typography component="h2" variant="sectionTitle">
                    Come funziona
                  </Typography>
                </Stack>
                <Stack
                  spacing={0}
                  sx={{ borderBlock: "1px solid", borderColor: "border.main" }}
                >
                  {principles.map((principle) => (
                    <Box
                      key={principle.title}
                      sx={{
                        display: "grid",
                        gap: 2,
                        gridTemplateColumns: "40px minmax(0, 1fr)",
                        py: 2.5,
                      }}
                    >
                      <Typography color="primary.main" variant="overline">
                        {principle.number}
                      </Typography>
                      <Stack spacing={0.75}>
                        <Typography component="h3" variant="h5">
                          {principle.title}
                        </Typography>
                        <Typography color="text.secondary">
                          {principle.description}
                        </Typography>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </FadeInOnScroll>
          </Box>
        </AppContainer>
      </AppSection>

      <AppSection sx={{ bgcolor: "surfaceAlt.main" }}>
        <AppContainer>
          <FadeInOnScroll>
            <Box
              sx={{
                display: "grid",
                gap: { xs: 4, md: 9 },
                gridTemplateColumns: { md: "minmax(0, 0.8fr) minmax(0, 1.2fr)" },
              }}
            >
              <Stack spacing={1.5}>
                <Typography color="primary.main" variant="overline">
                  Origini e filosofia
                </Typography>
                <Typography component="h2" variant="sectionTitle">
                  Un metodo nato dall&apos;esperienza del corpo.
                </Typography>
              </Stack>
              <Stack spacing={2.5} sx={{ maxWidth: 720 }}>
                <Typography color="text.secondary">
                  Il sistema è stato ideato negli anni Ottanta dal ballerino
                  professionista di origine rumena Juliu Horvath. Dopo un grave
                  infortunio che ne compromise la carriera, sviluppò questa
                  disciplina unendo principi di yoga, danza, tai chi e nuoto.
                </Typography>
                <Typography color="text.secondary">
                  L&apos;obiettivo è aumentare la flessibilità, rinforzare i
                  muscoli profondi e migliorare l&apos;allineamento della colonna
                  vertebrale attraverso un movimento continuo e consapevole.
                </Typography>
                <Box>
                  <AppButton href="/contact">Parliamone insieme</AppButton>
                </Box>
              </Stack>
            </Box>
          </FadeInOnScroll>
        </AppContainer>
      </AppSection>
    </>
  );
}

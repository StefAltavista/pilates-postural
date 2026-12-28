import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { FadeInOnScroll } from "@/components/common/FadeInOnScroll";
import { OptimizedImage } from "@/components/common/OptimizedImage";

const equipment = [
  {
    number: "01",
    title: "Reformer",
    quality: "Precisione e controllo",
    description:
      "Il carrello scorrevole e le molle accompagnano ogni gesto, rendendo il lavoro preciso, graduale e personale.",
    image: "/images/palestra/PHOTO-2026-07-29-17-28-20(4).jpg",
    imagePosition: "38% center",
    alt: "Reformer in legno nella sala Pilates dello studio",
  },
  {
    number: "02",
    title: "Cadillac",
    quality: "Sostegno e ampiezza",
    description:
      "La struttura con barre e molle offre sostegno e nuove possibilità per allungare, rinforzare e coordinare il corpo.",
    image: "/images/home/home2.jpg",
    imagePosition: "78% center",
    alt: "Cadillac e attrezzi Pilates nella sala dello studio",
  },
  {
    number: "03",
    title: "Barrel",
    quality: "Apertura e mobilità",
    description:
      "La sua curva sostiene il corpo e invita ad aprire il torace, allungare la schiena e cambiare prospettiva.",
    image: "/images/palestra/1.jpg",
    imagePosition: "82% center",
    alt: "Barrel in legno nella sala Pilates dello studio",
  },
];

export function EquipmentSection() {
  return (
    <AppSection sx={{ bgcolor: "surface.light" }}>
      <AppContainer>
        <FadeInOnScroll>
          <Box
            aria-hidden
            sx={{
              aspectRatio: "1025 / 713",
              maskImage: "url('/images/teaser1.png')",
              maskPosition: "center",
              maskRepeat: "no-repeat",
              maskSize: "contain",
              maxWidth: 520,
              mb: { xs: 6, md: 9 },
              mx: "auto",
              overflow: "hidden",
              position: "relative",
              WebkitMaskImage: "url('/images/teaser1.png')",
              WebkitMaskPosition: "center",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskSize: "contain",
              width: { xs: "80%", sm: "50%" },
            }}
          >
            <OptimizedImage
              src="/images/home/home2.jpg"
              alt=""
              fill
              sizes="(max-width: 599px) 80vw, 520px"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </Box>
        </FadeInOnScroll>

        <FadeInOnScroll>
          <Stack spacing={1.5} sx={{ maxWidth: 760, mb: { xs: 4, md: 6 } }}>
            <Typography color="primary.main" variant="overline">
              Gli attrezzi Pilates
            </Typography>
            <Typography component="h2" variant="sectionTitle">
              Tre attrezzi, un percorso su misura.
            </Typography>
            <Typography color="text.secondary" variant="secondarySubtitle">
              Ogni attrezzo accompagna il corpo in modo diverso. Non serve
              conoscerli già: il lavoro prende forma insieme, un gesto alla volta.
            </Typography>
          </Stack>
        </FadeInOnScroll>

        <Box
          sx={{
            display: "grid",
            gap: { xs: 3, md: 2.5, lg: 3 },
            gridTemplateColumns: { md: "repeat(3, minmax(0, 1fr))" },
          }}
        >
          {equipment.map((item, index) => (
            <FadeInOnScroll delayMs={index * 100} key={item.title}>
              <Box component="article">
                <Box
                  sx={{
                    aspectRatio: { xs: "4 / 3", md: "4 / 5" },
                    bgcolor: "surfaceAlt.dark",
                    borderRadius: 2,
                    overflow: "hidden",
                    position: "relative",
                    "&::after": {
                      background:
                        "linear-gradient(180deg, transparent 54%, rgba(10, 46, 43, 0.52) 100%)",
                      content: '\"\"',
                      inset: 0,
                      pointerEvents: "none",
                      position: "absolute",
                    },
                  }}
                >
                  <OptimizedImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 899px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: item.imagePosition }}
                  />
                  <Typography
                    aria-hidden="true"
                    component="span"
                    sx={{
                      bottom: 16,
                      color: "common.white",
                      fontFamily: "inherit",
                      fontSize: "0.82rem",
                      letterSpacing: "0.12em",
                      position: "absolute",
                      right: 18,
                      zIndex: 1,
                    }}
                  >
                    {item.number}
                  </Typography>
                </Box>

                <Stack spacing={1} sx={{ pt: 2.25 }}>
                  <Typography color="primary.main" variant="overline">
                    {item.quality}
                  </Typography>
                  <Typography component="h3" variant="h3">
                    {item.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {item.description}
                  </Typography>
                </Stack>
              </Box>
            </FadeInOnScroll>
          ))}
        </Box>
      </AppContainer>
    </AppSection>
  );
}

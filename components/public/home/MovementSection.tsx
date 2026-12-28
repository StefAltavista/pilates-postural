import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppCard } from "@/components/common/AppCard";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { FadeInOnScroll } from "@/components/common/FadeInOnScroll";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import Link from "next/link";

const highlights = [
  {
    title: "Pilates posturale",
    text: "Percorsi a corpo libero e con attrezzi per ritrovare allineamento, respiro e controllo.",
    image: "/icons/reformer.png",
    link: "/pilates",
  },
  {
    title: "Massoterapia",
    text: "Trattamenti manuali pensati per alleggerire tensioni, accompagnare il recupero e favorire benessere.",
    image: "/icons/massage.png",
    link: "/massaggi",
  },
  {
    title: "Gyrotonic",
    text: "Movimenti circolari e fluidi per dare spazio alla colonna e migliorare mobilità e coordinazione.",
    image: "/icons/gyrotonic.png",
    link: "/gyrotonic-gyrokinesis",
  },
];

export function MovementSection() {
  return (
    <AppSection
      id="movimento"
      sx={{ bgcolor: "background.paper", color: "surfaceAlt.light" }}
    >
      <FadeInOnScroll>
        <AppContainer>
          <Stack spacing={1} sx={{ mb: 4 }}>
            <Typography color="surfaceAlt.light" variant="overline">
              Movimento, Pilates, Gyrotonic
            </Typography>
            <Typography component="h2" variant="sectionTitle">
              Percorsi per muoversi con più libertà
            </Typography>
          </Stack>
          <Box
            sx={{
              display: "grid",
              gap: 3,
              gridTemplateColumns: {
                sm: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              },
            }}
          >
            {highlights.map((item) => (
              <AppCard
                key={item.title}
                sx={{
                  bgcolor: "surfaceAlt.main",
                  overflow: "hidden",
                  color: "text.primary",
                  border: "none",
                }}
              >
                <Link href={`${item.link}`}>
                  <Box
                    sx={{
                      aspectRatio: "4 / 3",
                      bgcolor: "surface.light",

                      border: "none",
                      position: "relative",
                    }}
                  >
                    <OptimizedImage
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: "contain" }}
                    />
                  </Box>
                  <Stack
                    spacing={1}
                    sx={{ bgcolor: "surfaceAlt.main", p: { xs: 2, md: 2.5 } }}
                  >
                    <Typography component="h3" variant="h4">
                      {item.title}
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      {item.text}
                    </Typography>
                  </Stack>
                </Link>
              </AppCard>
            ))}
          </Box>
        </AppContainer>
      </FadeInOnScroll>
    </AppSection>
  );
}

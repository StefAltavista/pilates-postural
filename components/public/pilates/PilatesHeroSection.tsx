import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppButton } from "@/components/common/AppButton";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { FadeInOnScroll } from "@/components/common/FadeInOnScroll";
import { OptimizedImage } from "@/components/common/OptimizedImage";

export function PilatesHeroSection() {
  return (
    <AppSection sx={{ bgcolor: "background.default" }}>
      <AppContainer>
        <Box
          sx={{
            alignItems: "center",
            display: "grid",
            gap: { xs: 4, md: 7 },
            gridTemplateColumns: { md: "minmax(0, 1fr) minmax(0, 1fr)" },
          }}
        >
          <FadeInOnScroll>
            <Box
              sx={{
                aspectRatio: { xs: "4 / 3", md: "5 / 6" },
                bgcolor: "surfaceAlt.main",
                borderRadius: 2,
                overflow: "hidden",
                position: "relative",
              }}
            >
              <OptimizedImage
                src="/images/home/home2.jpg"
                alt="Reformer e attrezzi Pilates nello studio a Rapallo"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 45vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </Box>
          </FadeInOnScroll>

          <FadeInOnScroll delayMs={100}>
            <Stack spacing={{ xs: 2, md: 2.5 }} sx={{ maxWidth: 660 }}>
              <Typography color="primary.main" variant="overline">
                Pilates posturale · Rapallo
              </Typography>
              <Typography component="h1" variant="primaryTitle">
                Pilates, un movimento preciso che parte da te.
              </Typography>
              <Typography color="text.secondary" variant="secondarySubtitle">
                A corpo libero o con gli attrezzi, ogni lezione segue il tuo
                ritmo. Reformer, Cadillac e Barrel aiutano a lavorare su forza,
                mobilità e consapevolezza del corpo.
              </Typography>
              <Box>
                <AppButton href="/calendario">Consulta il calendario</AppButton>
              </Box>
            </Stack>
          </FadeInOnScroll>
        </Box>
      </AppContainer>
    </AppSection>
  );
}

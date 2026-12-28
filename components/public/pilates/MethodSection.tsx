import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppButton } from "@/components/common/AppButton";
import { AppContainer } from "@/components/common/AppContainer";
import { AppSection } from "@/components/common/AppSection";
import { FadeInOnScroll } from "@/components/common/FadeInOnScroll";
import { OptimizedImage } from "@/components/common/OptimizedImage";

const movementQualities = [
  { machine: "Reformer", quality: "ritmo, precisione, sostegno" },
  { machine: "Cadillac", quality: "allungamento, controllo, fiducia" },
  { machine: "Barrel", quality: "apertura, mobilità, leggerezza" },
];

export function MethodSection() {
  return (
    <AppSection sx={{ bgcolor: "background.paper", color: "common.white" }}>
      <AppContainer>
        <Box
          sx={{
            alignItems: "center",
            display: "grid",
            gap: { xs: 5, md: 7 },
            gridTemplateColumns: { md: "minmax(0, 0.9fr) minmax(0, 1.1fr)" },
          }}
        >
          <FadeInOnScroll>
            <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ maxWidth: 560 }}>
              <Typography color="surfaceAlt.light" variant="overline">
                Il metodo Pilates
              </Typography>
              <Typography component="h2" variant="sectionTitle">
                Ogni gesto ha il suo spazio.
              </Typography>
              <Typography color="surfaceAlt.light" variant="secondarySubtitle">
                Gli attrezzi sostengono e guidano il movimento. La lezione si
                adatta a ciò di cui hai bisogno, con attenzione al respiro,
                all&apos;allineamento e alla qualità di ogni gesto.
              </Typography>

              <Stack
                spacing={0}
                sx={{ borderBlock: "1px solid rgba(255,255,255,0.28)" }}
              >
                {movementQualities.map((item, index) => (
                  <Box
                    key={item.machine}
                    sx={{
                      alignItems: { sm: "baseline" },
                      borderBottom:
                        index < movementQualities.length - 1
                          ? "1px solid rgba(255,255,255,0.28)"
                          : "none",
                      display: "grid",
                      gap: { xs: 0.25, sm: 2 },
                      gridTemplateColumns: { sm: "minmax(150px, 0.8fr) 1.2fr" },
                      py: 1.75,
                    }}
                  >
                    <Typography component="h3" variant="h5">
                      {item.machine}
                    </Typography>
                    <Typography color="surfaceAlt.light">
                      {item.quality}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              <Box>
                <AppButton color="inherit" href="/calendario" variant="outlined">
                  Consulta il calendario
                </AppButton>
              </Box>
            </Stack>
          </FadeInOnScroll>

          <FadeInOnScroll delayMs={120}>
            <Box
              sx={{
                aspectRatio: { xs: "4 / 3", md: "5 / 6" },
                borderRadius: 2,
                boxShadow: "0 24px 70px rgba(6, 44, 41, 0.24)",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <OptimizedImage
                src="/images/palestra/PHOTO-2026-07-29-17-28-20(4).jpg"
                alt="Attrezzi Pilates nella sala dello studio tra legno, luce e verde"
                fill
                sizes="(max-width: 899px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "24% center" }}
              />
            </Box>
          </FadeInOnScroll>
        </Box>
      </AppContainer>
    </AppSection>
  );
}

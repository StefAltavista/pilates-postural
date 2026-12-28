import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { OptimizedImage } from "@/components/common/OptimizedImage";

export function CalendarIntroSection() {
  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2}>
        <Box aria-hidden="true" sx={{ flex: "none", width: { xs: 100, sm: 300 } }}>
          <OptimizedImage src="/icons/calendar.png" alt="" width={200} height={200} />
        </Box>
        <Stack spacing={{ xs: 1.5, sm: 2 }} sx={{ alignItems: "center" }}>
          <Typography component="h1" variant="primaryTitle">
            Calendario delle lezioni di Pilates di gruppo.
          </Typography>
        </Stack>
      </Stack>
      <Typography color="text.secondary" variant="secondarySubtitle">
        Gli orari del calendario sono per le lezioni di Pilates di gruppo.
        Consulta le disponibilità e chiamaci al +39 349 174 7713 per riservare
        un posto: saremo felici di aiutarti.
      </Typography>
    </Stack>
  );
}

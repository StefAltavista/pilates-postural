import Box from "@mui/material/Box";
import { ReadOnlyCalendar } from "./ReadOnlyCalendar";

export function AvailabilityCalendarSection() {
  return (
    <Box
      sx={{
        border: 1,
        borderColor: "border.main",
        borderRadius: 3,
        bgcolor: "surface.light",
        overflow: "hidden",
        width: { xs: "100%", lg: "60%" },
        mx: "auto",
      }}
    >
      <ReadOnlyCalendar />
    </Box>
  );
}

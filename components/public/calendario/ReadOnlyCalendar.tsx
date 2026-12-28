"use client";

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const timeZone = "Europe/Rome";
const weekdayNames = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
const monthFormatter = new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric", timeZone: "UTC" });
const dateFormatter = new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const timeFormatter = new Intl.DateTimeFormat("it-IT", { hour: "2-digit", minute: "2-digit", timeZone });

function todayInRome() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (name: string) => parts.find((part) => part.type === name)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function moveMonth(month: string, offset: number) {
  const [year, monthNumber] = month.split("-").map(Number);
  const date = new Date(Date.UTC(year, monthNumber - 1 + offset, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function calendarDays(month: string) {
  const [year, monthNumber] = month.split("-").map(Number);
  const firstDay = new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  return [
    ...Array.from({ length: (firstDay + 6) % 7 }, () => ""),
    ...Array.from({ length: daysInMonth }, (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`),
  ];
}

type SlotsResponse = { slots?: Record<string, string[]>; error?: string };

export function ReadOnlyCalendar() {
  const [today] = useState(todayInRome);
  const [month, setMonth] = useState(() => todayInRome().slice(0, 7));
  const [selectedDay, setSelectedDay] = useState(today);
  const [slots, setSlots] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const maxMonth = moveMonth(today.slice(0, 7), 12);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/calendar?month=${month}`, { signal: controller.signal })
      .then(async (response) => {
        const result = (await response.json()) as SlotsResponse;
        if (!response.ok || !result.slots) throw new Error(result.error ?? "Disponibilità non disponibili.");
        return result.slots;
      })
      .then((result) => {
        setSlots(result);
        setSelectedDay((day) =>
          day.startsWith(month) && day >= today && (result[day]?.length ?? 0) > 0
            ? day
            : Object.keys(result).sort().find((date) => date >= today && result[date].length > 0) ??
              (month === today.slice(0, 7) ? today : `${month}-01`),
        );
        setError("");
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        setSlots({});
        setError(reason instanceof Error ? reason.message : "Disponibilità non disponibili.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [month, today]);

  const [year, monthNumber] = month.split("-").map(Number);
  const days = calendarDays(month);
  const selectedSlots = slots[selectedDay] ?? [];

  function changeMonth(offset: number) {
    setLoading(true);
    setError("");
    setSlots({});
    setMonth((current) => moveMonth(current, offset));
  }

  return (
    <Box sx={{ minHeight: 360, p: { xs: 2, sm: 2.5 } }}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Typography component="h2" sx={{ textTransform: "capitalize" }} variant="h5">
          {monthFormatter.format(new Date(Date.UTC(year, monthNumber - 1, 1)))}
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button aria-label="Mese precedente" disabled={month <= today.slice(0, 7)} onClick={() => changeMonth(-1)} variant="outlined">‹</Button>
          <Button aria-label="Mese successivo" disabled={month >= maxMonth} onClick={() => changeMonth(1)} variant="outlined">›</Button>
        </Stack>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gap: { xs: 1, sm: 2 },
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "minmax(0, 4fr) minmax(0, 1fr)",
          },
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ display: "grid", gap: 0.5, gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}>
            {weekdayNames.map((day) => (
              <Typography
                color="text.secondary"
                key={day}
                sx={{ fontWeight: 600, textAlign: "center" }}
                variant="body2"
              >
                {day}
              </Typography>
            ))}
            {days.map((day, index) => {
              if (!day) return <Box aria-hidden="true" key={`empty-${index}`} />;
              const available = !loading && !error && (slots[day]?.length ?? 0) > 0;
              const past = day < today;
              return (
                <Button
                  key={day}
                  aria-label={`${dateFormatter.format(new Date(`${day}T00:00:00Z`))}${available ? ", orari disponibili" : ""}`}
                  aria-pressed={selectedDay === day}
                  disabled={past || loading || !!error}
                  onClick={() => setSelectedDay(day)}
                  sx={{
                    aspectRatio: "1 / 1",
                    border: 1,
                    borderColor: selectedDay === day ? "primary.main" : "transparent",
                    borderRadius: 2,
                    color: available ? "primary.main" : "text.primary",
                    fontWeight: available ? 700 : 400,
                    minHeight: 0,
                    minWidth: 0,
                    p: 0,
                    bgcolor: available ? "background.default" : "transparent",
                    "&[aria-pressed='true']": { bgcolor: "primary.main", color: "common.white" },
                  }}
                  variant="text"
                >
                  {Number(day.slice(-2))}
                </Button>
              );
            })}
          </Box>
          <Typography color="text.secondary" sx={{ mt: 1 }} variant="body2">
            I giorni evidenziati hanno orari disponibili.
          </Typography>
        </Box>

        <Box
          aria-live="polite"
          sx={{
            borderColor: "border.main",
            borderLeft: { xs: 0, sm: 1 },
            borderTop: { xs: 1, sm: 0 },
            minWidth: 0,
            pl: { xs: 0, sm: 2 },
            pt: { xs: 2, sm: 0 },
          }}
        >
          {loading ? (
            <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
              <CircularProgress size={20} />
              <Typography color="text.secondary">Caricamento delle disponibilità…</Typography>
            </Stack>
          ) : error ? (
            <Typography color="text.secondary">{error} Chiama lo studio per conoscere gli orari.</Typography>
          ) : (
            <Stack spacing={2}>
              <Typography component="h3" variant="h6" sx={{ textTransform: "capitalize" }}>
                {dateFormatter.format(new Date(`${selectedDay}T00:00:00Z`))}
              </Typography>
              {selectedSlots.length > 0 ? (
                <Stack
                  direction={{ xs: "row", lg: "column" }}
                  sx={{ alignItems: { lg: "flex-start" }, flexWrap: { xs: "wrap", lg: "nowrap" }, gap: 1 }}
                >
                  {selectedSlots.map((slot) => (
                    <Box key={slot} sx={{ border: 1, borderColor: "primary.main", borderRadius: 2, color: "primary.main", px: 1.5, py: 1 }}>
                      <Typography variant="body1">{timeFormatter.format(new Date(slot))}</Typography>
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary">Nessun orario disponibile in questo giorno.</Typography>
              )}
            </Stack>
          )}
        </Box>
      </Box>

      <Stack spacing={1} sx={{ mt: 2 }}>
        <Typography color="text.secondary" variant="body2">Orari indicati nel fuso orario di Roma. Le disponibilità possono cambiare.</Typography>
        <Box>
          <Button href="tel:+393491747713" variant="contained">Chiama per riservare una lezione</Button>
        </Box>
      </Stack>
    </Box>
  );
}

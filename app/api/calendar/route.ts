import type { NextRequest } from "next/server";

const CAL_API_VERSION = "2024-09-04";
const ROME_TIME_ZONE = "Europe/Rome";
const CAL_EVENT = {
  username: "stef-ltv",
  eventTypeSlug: "pilates-availabilities",
} as const;

function currentRomeMonth() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: ROME_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  return Number(year) * 12 + Number(month) - 1;
}

export async function GET(request: NextRequest) {
  const month = request.nextUrl.searchParams.get("month") ?? "";
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
    return Response.json({ error: "Mese non valido." }, { status: 400 });
  }

  const [year, monthNumber] = month.split("-").map(Number);
  const monthIndex = year * 12 + monthNumber - 1;
  const currentMonth = currentRomeMonth();
  if (monthIndex < currentMonth || monthIndex > currentMonth + 12) {
    return Response.json({ error: "Mese fuori intervallo." }, { status: 400 });
  }

  const lastDay = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const query = new URLSearchParams({
    username: CAL_EVENT.username,
    eventTypeSlug: CAL_EVENT.eventTypeSlug,
    start: `${month}-01`,
    end: `${month}-${String(lastDay).padStart(2, "0")}`,
    timeZone: ROME_TIME_ZONE,
  });

  try {
    const response = await fetch(`https://api.cal.com/v2/slots?${query}`, {
      headers: {
        "cal-api-version": CAL_API_VERSION,
      },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return Response.json({ error: "Disponibilità temporaneamente non disponibili." }, { status: 502 });
    }

    const payload: unknown = await response.json();
    if (!payload || typeof payload !== "object" || !("data" in payload)) {
      throw new Error("Invalid Cal.com response");
    }

    const data = payload.data;
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Invalid Cal.com slots");
    }

    const slots: Record<string, string[]> = {};
    for (const [date, entries] of Object.entries(data)) {
      if (!date.startsWith(`${month}-`) || !Array.isArray(entries)) continue;
      slots[date] = entries
        .map((entry: unknown) =>
          typeof entry === "string"
            ? entry
            : entry && typeof entry === "object" && "start" in entry && typeof entry.start === "string"
              ? entry.start
              : null,
        )
        .filter((start): start is string => start !== null && !Number.isNaN(Date.parse(start)));
    }

    return Response.json({ slots }, { headers: { "Cache-Control": "public, max-age=30" } });
  } catch {
    return Response.json({ error: "Disponibilità temporaneamente non disponibili." }, { status: 502 });
  }
}

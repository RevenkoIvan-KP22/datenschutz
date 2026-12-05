import { cookies } from "next/headers";
import { CONSENT_COOKIE, STATS_COOKIE } from "../../_components/storageKeys";

type VisitStats = {
  visits: number;
  totalSeconds: number;
  lastVisit: string;
};

const MAX_DURATION_SECONDS = 60 * 60 * 24;

const statsById = new Map<string, VisitStats>();

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const statsId = cookieStore.get(STATS_COOKIE)?.value;

  if (cookieStore.get(CONSENT_COOKIE)?.value !== "all" || !statsId) {
    return new Response(null, { status: 204 });
  }

  const body: unknown = await request.json().catch(() => null);
  const stats = statsById.get(statsId) ?? { visits: 0, totalSeconds: 0, lastVisit: "" };

  if (isVisit(body)) {
    stats.visits += 1;
    stats.lastVisit = new Date().toISOString();
  } else if (isDuration(body)) {
    stats.totalSeconds += Math.round(body.seconds);
  } else {
    return new Response(null, { status: 400 });
  }

  statsById.set(statsId, stats);
  console.log(`[Statistik] ${statsId}:`, stats);
  return new Response(null, { status: 204 });
}

function isVisit(body: unknown): body is { type: "visit" } {
  return typeof body === "object" && body !== null && "type" in body && body.type === "visit";
}

function isDuration(body: unknown): body is { type: "duration"; seconds: number } {
  return (
    typeof body === "object" &&
    body !== null &&
    "type" in body &&
    body.type === "duration" &&
    "seconds" in body &&
    typeof body.seconds === "number" &&
    body.seconds >= 0 &&
    body.seconds <= MAX_DURATION_SECONDS
  );
}

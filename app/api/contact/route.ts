import { SITE } from "@/lib/constants";
import { inquiryError } from "@/lib/inquiry";

export const maxDuration = 130;

// Best-effort burst protection per server instance. Store no message content.
const attempts = new Map<string, { count: number; until: number }>();
function tooFrequent(request: Request) {
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0] ??
    "local";
  const now = Date.now();
  for (const [key, bucket] of attempts) if (bucket.until <= now) attempts.delete(key);
  const bucket = attempts.get(ip);
  if (bucket) return ++bucket.count > 4;
  if (attempts.size >= 2000) return true;
  attempts.set(ip, { count: 1, until: now + 60_000 });
  return false;
}

function fail(status: number) {
  return Response.json({ ok: false }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json")
    return fail(415);
  if (Number(request.headers.get("content-length")) > 20_000) return fail(413);

  const data = await request.json().catch(() => null);
  if (
    !data ||
    data.website ||
    typeof data.name !== "string" ||
    typeof data.email !== "string" ||
    typeof data.message !== "string" ||
    (data.mobile !== undefined && typeof data.mobile !== "string")
  )
    return fail(400);
  const fields = {
    name: data.name.trim(),
    mobile: data.mobile?.trim() || "",
    email: data.email.trim(),
    message: data.message.trim(),
  };
  if (inquiryError(fields)) return fail(400);
  if (tooFrequent(request)) return fail(429);

  // Pin the recipient and portfolio URL. Never forward arbitrary client fields
  // (including relay options like _cc or _webhook).
  try {
    const response = await fetch("https://formsubmit.co/ajax/" + SITE.email, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE.website,
        Referer: SITE.website + "/",
      },
      body: JSON.stringify({
        ...fields,
        _subject: "New inquiry from Sangram’s IVAR portfolio",
        _template: "table",
      }),
      signal: AbortSignal.timeout(120_000),
      redirect: "error",
    });
    if (!response.ok) return fail(response.status === 429 ? 429 : 502);
    const result = await response.json();
    if (result?.success !== true && result?.success !== "true") return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(504);
  }
}

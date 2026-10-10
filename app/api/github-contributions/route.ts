import { profile } from "@/data/portfolio";

export async function GET() {
  const username = new URL(profile.github).pathname.split("/").filter(Boolean)[0];
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) throw new Error("Contribution feed unavailable");
    const data = await response.json();
    if (!Array.isArray(data?.contributions)) throw new Error("Invalid contribution data");
    return Response.json({ contributions: data.contributions });
  } catch {
    return Response.json({ error: "GitHub activity is temporarily unavailable" }, { status: 503 });
  }
}

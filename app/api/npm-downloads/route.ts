import { NextResponse } from "next/server";

const PACKAGE_NAME = "@jeremiahmanalang/excel-mapping";
const START_YEAR = 2025;
const START_DATE = `${START_YEAR}-01-01`;

function formatIsoDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function buildYearlyRanges(startIso: string, endDate: Date): Array<[string, string]> {
  const ranges: Array<[string, string]> = [];
  let cursor = new Date(`${startIso}T00:00:00Z`);
  const endUtc = new Date(
    Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate())
  );

  while (cursor <= endUtc) {
    const chunkEnd = new Date(cursor.getTime());
    chunkEnd.setUTCDate(chunkEnd.getUTCDate() + 364);
    const boundedEnd = chunkEnd < endUtc ? chunkEnd : endUtc;
    ranges.push([formatIsoDate(cursor), formatIsoDate(boundedEnd)]);

    const nextStart = new Date(boundedEnd.getTime());
    nextStart.setUTCDate(nextStart.getUTCDate() + 1);
    cursor = nextStart;
  }

  return ranges;
}

export async function GET() {
  const encodedPkg = encodeURIComponent(PACKAGE_NAME);
  const ranges = buildYearlyRanges(START_DATE, new Date());

  try {
    const results = await Promise.all(
      ranges.map(async ([from, to]) => {
        const res = await fetch(
          `https://api.npmjs.org/downloads/point/${from}:${to}/${encodedPkg}`,
          {
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(4000),
          }
        );

        if (!res.ok) return 0;
        const data = (await res.json()) as { downloads?: unknown };
        return typeof data.downloads === "number" ? data.downloads : 0;
      })
    );

    const downloads = results.reduce((sum, count) => sum + count, 0);

    return NextResponse.json(
      { package: PACKAGE_NAME, downloads },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { package: PACKAGE_NAME, downloads: null },
      { status: 200 }
    );
  }
}

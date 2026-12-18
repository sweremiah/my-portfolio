import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

type StatEventBody = {
  type?: "view" | "poke" | "mug_refill" | "duration";
  sessionId?: string;
  seconds?: number;
};

type MonthlyStatRow = {
  year: number;
  month: number;
  views: number;
  developer_pokes: number;
  mug_refills: number;
};

type DurationRow = {
  year: number;
  month: number;
  duration_seconds: number;
};

function getManilaYearMonth(date: Date = new Date()): {
  year: number;
  month: number;
} {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "numeric",
  }).formatToParts(date);

  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value);

  return {
    year: Number.isFinite(year) ? year : date.getUTCFullYear(),
    month: Number.isFinite(month) ? month : date.getUTCMonth() + 1,
  };
}

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { configured: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const { year, month } = getManilaYearMonth();

  try {
    const [statsRes, durationsRes] = await Promise.all([
      supabase
        .from("monthly_portfolio_stats")
        .select("year, month, views, developer_pokes, mug_refills"),
      supabase
        .from("portfolio_visit_durations")
        .select("year, month, duration_seconds"),
    ]);

    if (statsRes.error) {
      return NextResponse.json(
        { configured: false },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const rows = (statsRes.data ?? []) as MonthlyStatRow[];
    let totalViews = 0;
    let totalCups = 0;
    let currentRow: MonthlyStatRow | undefined;

    for (const row of rows) {
      totalViews += row.views ?? 0;
      totalCups += row.mug_refills ?? 0;
      if (row.year === year && row.month === month) {
        currentRow = row;
      }
    }

    const durationRows = ((durationsRes.data ?? []) as DurationRow[]).filter(
      (r) => typeof r.duration_seconds === "number" && r.duration_seconds > 0
    );
    const overallAvgDurationSeconds =
      durationRows.length > 0
        ? Math.round(
            durationRows.reduce((sum, r) => sum + r.duration_seconds, 0) /
              durationRows.length
          )
        : 0;

    const monthDurations = durationRows.filter(
      (r) => r.year === year && r.month === month
    );
    const monthlyAvgDurationSeconds =
      monthDurations.length > 0
        ? Math.round(
            monthDurations.reduce((sum, r) => sum + r.duration_seconds, 0) /
              monthDurations.length
          )
        : 0;

    return NextResponse.json(
      {
        configured: true,
        totalViews,
        totalCups,
        overallAvgDurationSeconds,
        currentMonth: {
          year,
          month,
          views: currentRow?.views ?? 0,
          developerPokes: currentRow?.developer_pokes ?? 0,
          mugRefills: currentRow?.mug_refills ?? 0,
          avgDurationSeconds: monthlyAvgDurationSeconds,
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { configured: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ configured: false, ok: false });
  }

  let body: StatEventBody | null = null;
  try {
    const raw = await request.text();
    body = raw ? (JSON.parse(raw) as StatEventBody) : null;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const type = body?.type;
  if (
    type !== "view" &&
    type !== "poke" &&
    type !== "mug_refill" &&
    type !== "duration"
  ) {
    return NextResponse.json(
      { ok: false, error: "Invalid event type" },
      { status: 400 }
    );
  }

  const { year, month } = getManilaYearMonth();

  try {
    if (type === "duration") {
      const sessionId =
        typeof body?.sessionId === "string" ? body.sessionId.trim() : "";
      const rawSeconds =
        typeof body?.seconds === "number" ? Math.round(body.seconds) : 0;

      if (!sessionId || sessionId.length > 128 || rawSeconds < 1) {
        return NextResponse.json({ ok: false }, { status: 400 });
      }

      const clampedSeconds = Math.min(1800, rawSeconds);
      const { error } = await supabase.rpc("record_visit_duration", {
        p_session_id: sessionId,
        p_year: year,
        p_month: month,
        p_delta_seconds: clampedSeconds,
      });

      if (error) {
        return NextResponse.json({ ok: false }, { status: 200 });
      }
      return NextResponse.json({ ok: true });
    }

    const { error } = await supabase.rpc("increment_monthly_stat", {
      p_year: year,
      p_month: month,
      p_views: type === "view" ? 1 : 0,
      p_pokes: type === "poke" ? 1 : 0,
      p_refills: type === "mug_refill" ? 1 : 0,
    });

    if (error) {
      return NextResponse.json({ ok: false }, { status: 200 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}

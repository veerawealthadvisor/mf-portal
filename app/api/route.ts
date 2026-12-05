import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://www.amfiindia.com/spages/NAVAll.txt", {
      next: { revalidate: 3600 },
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (!res.ok) return NextResponse.json({ error: `AMFI ${res.status}` }, { status: 502 });

    const text = await res.text();
    const navs: Record<string, { nav: number; date: string }> = {};
    for (const line of text.split("\n")) {
      const p = line.split(";");
      if (p.length < 6) continue;
      const code = p[0].trim();
      const nav = parseFloat(p[4]);
      if (/^\d+$/.test(code) && nav > 0) navs[code] = { nav, date: p[5].trim() };
    }
    return NextResponse.json(navs);
  } catch {
    return NextResponse.json({ error: "fetch failed" }, { status: 502 });
  }
}
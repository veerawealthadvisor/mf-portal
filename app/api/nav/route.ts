import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const code = new URL(req.url).searchParams.get("code") || "";
  if (!/^\d+$/.test(code)) return NextResponse.json({ error: "bad code" }, { status: 400 });
  try {
    const res = await fetch(`https://api.mfapi.in/mf/${code}/latest`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return NextResponse.json({ error: `mfapi ${res.status}` }, { status: 502 });
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ error: "fetch failed" }, { status: 502 });
  }
}
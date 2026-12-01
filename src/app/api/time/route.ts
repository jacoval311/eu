import { NextResponse } from "next/server";
import { getChicagoParts } from "@/lib/chicagoTime";

export const dynamic = "force-dynamic";

export async function GET() {
  const serverNowMs = Date.now();
  return NextResponse.json(
    {
      serverNowMs,
      chicago: getChicagoParts(serverNowMs),
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

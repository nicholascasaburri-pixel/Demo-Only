import { NextRequest, NextResponse } from "next/server";
import { isDemo } from "@/lib/demo";

let hipaaDemo = false;

export async function GET() {
  if (isDemo()) return NextResponse.json({ hipaaMode: hipaaDemo, orgName: "Demo Org" });
  // fallback to DB path (not used in DEMO)
  return NextResponse.json({ hipaaMode: false });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  if (isDemo()) {
    hipaaDemo = Boolean(body?.hipaaMode);
    return NextResponse.json({ hipaaMode: hipaaDemo });
  }
  return NextResponse.json({ hipaaMode: false });
}

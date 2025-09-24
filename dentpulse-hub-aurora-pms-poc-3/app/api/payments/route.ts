import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";


// AUTO-ADDED DEMO SWITCH
import { isDemo } from "@/lib/demo";
if (isDemo()) {
  
export async function POST(_req: NextRequest) {
  return NextResponse.json({ note: "DEMO_MODE: write disabled" }, { status: 200 });
}

}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const payment = await prisma.payment.create({ data: body });
  // Optional: update invoice status if fully paid (POC simplified)
  return NextResponse.json({ payment }, { status: 201 });
}

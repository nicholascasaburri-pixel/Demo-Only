import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionFromHeaders } from "@/lib/auth";
import { can } from "@/lib/rbac";


// AUTO-ADDED DEMO SWITCH
import { isDemo } from "@/lib/demo";
if (isDemo()) {
  
export async function GET(_req: NextRequest) {
  const { demoInvoices } = await import("@/lib/demo");
  return NextResponse.json({ invoices: demoInvoices() });
}
export async function POST(_req: NextRequest) {
  return NextResponse.json({ note: "DEMO_MODE: write disabled" }, { status: 200 });
}

}

export async function GET(req: NextRequest) {
  const session = getSessionFromHeaders(req.headers);
  if (!can("read:billing", session?.user)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const patientId = req.nextUrl.searchParams.get("patientId") || undefined;
  const invoices = await prisma.invoice.findMany({
    where: { patientId },
    include: { items: { include: { procedure: true } }, payments: true },
    orderBy: { date: "desc" }
  });
  return NextResponse.json({ invoices });
}

export async function POST(req: NextRequest) {
  const session = getSessionFromHeaders(req.headers);
  if (!can("write:billing", session?.user)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await req.json();
  const invoice = await prisma.invoice.create({ data: body });
  return NextResponse.json({ invoice }, { status: 201 });
}

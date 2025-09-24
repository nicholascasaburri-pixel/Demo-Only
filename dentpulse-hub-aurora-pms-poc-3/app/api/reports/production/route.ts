import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";


// AUTO-ADDED DEMO SWITCH
import { isDemo } from "@/lib/demo";
if (isDemo()) {
  
export async function GET() {
  const { demoProductionCollections } = await import("@/lib/demo");
  return NextResponse.json(demoProductionCollections());
}

}

export async function GET() {
  // Very rough "production vs. collections" (POC only)
  const invoices = await prisma.invoice.findMany({ include: { items: true, payments: true } });
  const production = invoices.reduce((sum, inv) => sum + inv.items.reduce((s, i) => s + Number(i.fee || 0), 0), 0);
  const collections = invoices.reduce((sum, inv) => sum + inv.payments.reduce((s, p) => s + Number(p.amount || 0), 0), 0);
  return NextResponse.json({ production, collections });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";


// AUTO-ADDED DEMO SWITCH
import { isDemo } from "@/lib/demo";
if (isDemo()) {
  
export async function GET() {
  const { demoInvoices } = await import("@/lib/demo");
  const inv = demoInvoices();
  let totalFees = 0, totalPayments = 0;
  for (const i of inv) {
    for (const it of i.items) totalFees += Number(it.fee||0);
    for (const p of i.payments) totalPayments += Number(p.amount||0);
  }
  return NextResponse.json({ ar: totalFees - totalPayments });
}

}

export async function GET() {
  // Simple AR = sum(fees) - sum(payments) across OPEN invoices (POC only)
  const invoices = await prisma.invoice.findMany({ include: { items: true, payments: true } });
  let totalFees = 0; let totalPayments = 0;
  for (const inv of invoices) {
    for (const item of inv.items) totalFees += Number(item.fee || 0);
    for (const pay of inv.payments) totalPayments += Number(pay.amount || 0);
  }
  const ar = totalFees - totalPayments;
  return NextResponse.json({ ar });
}

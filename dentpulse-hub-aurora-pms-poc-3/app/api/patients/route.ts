import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionFromHeaders } from "@/lib/auth";
import { can } from "@/lib/rbac";
import { audit } from "@/lib/audit";


// AUTO-ADDED DEMO SWITCH
import { isDemo } from "@/lib/demo";
if (isDemo()) {
  
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || "";
  const { demoPatients } = await import("@/lib/demo");
  return NextResponse.json({ patients: demoPatients(q) });
}
export async function POST(_req: NextRequest) {
  return NextResponse.json({ note: "DEMO_MODE: write disabled" }, { status: 200 });
}

}

export async function GET(req: NextRequest) {
  const session = getSessionFromHeaders(req.headers);
  if (!can("read:patients", session?.user)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const q = req.nextUrl.searchParams.get("q") || "";
  const patients = await prisma.patient.findMany({
    where: {
      OR: [
        { firstName: { contains: q, mode: "insensitive" } },
        { lastName: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
      ]
    },
    take: 50,
    orderBy: { updatedAt: "desc" }
  });
  return NextResponse.json({ patients });
}

export async function POST(req: NextRequest) {
  const session = getSessionFromHeaders(req.headers);
  if (!can("write:patients", session?.user)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await req.json();
  const created = await prisma.patient.create({ data: body });
  await audit(session?.user.id ?? null, "patient.create", created.id, null, created);
  return NextResponse.json({ patient: created }, { status: 201 });
}

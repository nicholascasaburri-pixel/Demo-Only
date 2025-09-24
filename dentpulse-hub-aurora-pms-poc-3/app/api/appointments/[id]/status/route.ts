import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";


// AUTO-ADDED DEMO SWITCH
import { isDemo } from "@/lib/demo";
if (isDemo()) {
  
export async function PATCH(_req: NextRequest) {
  return NextResponse.json({ note: "DEMO_MODE: write disabled" }, { status: 200 });
}

}

export async function PATCH(req: NextRequest, { params }: { params: { id: string }}) {
  const { status } = await req.json();
  const updated = await prisma.appointment.update({
    where: { id: params.id },
    data: { status }
  });
  return NextResponse.json({ appointment: updated });
}

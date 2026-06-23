import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { type } = await req.json();

  if (type !== "view" && type !== "buy") {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  await prisma.product.update({
    where: { id },
    data: type === "view"
      ? { viewCount: { increment: 1 } }
      : { buyCount: { increment: 1 } },
  });

  return NextResponse.json({ ok: true });
}

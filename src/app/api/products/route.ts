import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { SortOption } from "@/types";

const orderByMap: Record<SortOption, object> = {
  mostBought: { buyCount: "desc" },
  mostWatched: { viewCount: "desc" },
  bestPrice: { price: "asc" },
  newest: { createdAt: "desc" },
  featured: { featured: "desc" },
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const sort = (searchParams.get("sort") as SortOption) || "newest";

  const products = await prisma.product.findMany({
    where: category ? { category: { slug: category } } : {},
    orderBy: orderByMap[sort] ?? { createdAt: "desc" },
    include: { category: true },
  });

  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, description, price, categoryId, paymentLink, telegramLink, mediaUrl, mediaType, featured } = body;

  if (!name || !price || !categoryId || !paymentLink || !telegramLink || !mediaUrl || !mediaType) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const product = await prisma.product.create({
    data: {
      name,
      description: description || "",
      price: parseFloat(price),
      categoryId,
      paymentLink,
      telegramLink,
      mediaUrl,
      mediaType,
      featured: featured ?? false,
    },
    include: { category: true },
  });

  return NextResponse.json(product, { status: 201 });
}

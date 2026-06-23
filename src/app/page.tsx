import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import HeroHeader from "@/components/storefront/HeroHeader";
import FilterBar from "@/components/storefront/FilterBar";
import ProductGrid from "@/components/storefront/ProductGrid";
import type { SortOption, ProductWithCategory } from "@/types";

const orderByMap: Record<SortOption, object> = {
  mostBought: { buyCount: "desc" },
  mostWatched: { viewCount: "desc" },
  bestPrice: { price: "asc" },
  newest: { createdAt: "desc" },
  featured: { featured: "desc" },
};

interface PageProps {
  searchParams: Promise<{ category?: string; sort?: string }>;
}

async function StorefrontContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const category = params.category || "";
  const sort = (params.sort as SortOption) || "newest";

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: category ? { category: { slug: category } } : {},
      orderBy: orderByMap[sort] ?? { createdAt: "desc" },
      include: { category: true },
    }) as Promise<ProductWithCategory[]>,
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <FilterBar categories={categories} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 text-sm text-slate-500">
          {products.length} service{products.length !== 1 ? "s" : ""} available
        </div>
        <ProductGrid products={products} />
      </main>
    </>
  );
}

export default function HomePage(props: PageProps) {
  return (
    <div className="min-h-screen bg-bunker-bg">
      <HeroHeader />
      <Suspense fallback={<div className="h-14 border-b border-bunker-border" />}>
        <StorefrontContent {...props} />
      </Suspense>
    </div>
  );
}

import { prisma } from "@/lib/prisma";
import ProductTable from "@/components/admin/ProductTable";
import Link from "next/link";
import type { ProductWithCategory } from "@/types";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  }) as ProductWithCategory[];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-orbitron text-2xl font-bold gradient-text">Services</h1>
          <p className="text-slate-400 text-sm mt-1">{products.length} total services</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-sm font-semibold transition-all shadow-lg shadow-purple-900/30"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Service
        </Link>
      </div>

      <ProductTable products={products} />
    </div>
  );
}

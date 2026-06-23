import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import type { ProductWithCategory } from "@/types";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  }) as ProductWithCategory | null;

  if (!product) notFound();

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-orbitron text-2xl font-bold gradient-text">Edit Service</h1>
        <p className="text-slate-400 text-sm mt-1">{product.name}</p>
      </div>
      <div className="bg-bunker-card border border-bunker-border rounded-2xl p-8">
        <ProductForm initialData={product} />
      </div>
    </div>
  );
}

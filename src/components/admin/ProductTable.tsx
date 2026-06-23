"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { formatPrice, formatCount } from "@/lib/utils";
import type { ProductWithCategory } from "@/types";

interface ProductTableProps {
  products: ProductWithCategory[];
}

export default function ProductTable({ products }: ProductTableProps) {
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await fetch(`/api/products/${deleteId}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  return (
    <>
      <div className="bg-bunker-card border border-bunker-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-bunker-border">
                <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Service</th>
                <th className="text-left px-4 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Category</th>
                <th className="text-left px-4 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Price</th>
                <th className="text-left px-4 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Views</th>
                <th className="text-left px-4 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Sales</th>
                <th className="text-left px-4 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bunker-border">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    No services yet.{" "}
                    <Link href="/admin/products/new" className="text-neon-purple hover:text-purple-300 underline">
                      Add your first one
                    </Link>
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-bunker-bg/40 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-9 rounded-lg bg-bunker-bg border border-bunker-border overflow-hidden flex-shrink-0">
                          {product.mediaUrl && product.mediaType === "image" ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={product.mediaUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white line-clamp-1">{product.name}</p>
                          {product.description && (
                            <p className="text-xs text-slate-500 line-clamp-1">{product.description}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="purple">{product.category.name}</Badge>
                    </td>
                    <td className="px-4 py-4 text-price-green font-semibold text-sm">{formatPrice(product.price)}</td>
                    <td className="px-4 py-4 text-slate-300 text-sm">{formatCount(product.viewCount)}</td>
                    <td className="px-4 py-4 text-slate-300 text-sm">{formatCount(product.buyCount)}</td>
                    <td className="px-4 py-4">
                      {product.featured ? <Badge variant="cyan">Featured</Badge> : <Badge variant="gray">Standard</Badge>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${product.id}`}>
                          <Button variant="outline" size="sm">Edit</Button>
                        </Link>
                        <Button variant="danger" size="sm" onClick={() => setDeleteId(product.id)}>
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!deleteId}
        title="Delete Service"
        description="This action cannot be undone. The service and its media file will be permanently deleted."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />
    </>
  );
}

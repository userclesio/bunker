"use client";
import { useEffect } from "react";
import Image from "next/image";
import VideoPreview from "@/components/ui/VideoPreview";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { formatPrice, formatCount } from "@/lib/utils";
import type { ProductWithCategory } from "@/types";

interface ProductCardProps {
  product: ProductWithCategory;
}

export default function ProductCard({ product }: ProductCardProps) {
  useEffect(() => {
    const key = `viewed_${product.id}`;
    if (!sessionStorage.getItem(key)) {
      fetch(`/api/products/${product.id}/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "view" }),
      }).catch(() => {});
      sessionStorage.setItem(key, "1");
    }
  }, [product.id]);

  const handleBuy = async () => {
    await fetch(`/api/products/${product.id}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "buy" }),
    }).catch(() => {});
    window.open(product.paymentLink, "_blank", "noopener,noreferrer");
  };

  const handleContact = () => {
    window.open(product.telegramLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="group bg-bunker-card border border-bunker-border rounded-2xl overflow-hidden hover:border-neon-purple/40 transition-all duration-300 hover:shadow-lg hover:shadow-purple-900/20 flex flex-col">
      {/* Media */}
      <div className="relative aspect-video bg-bunker-bg overflow-hidden">
        {product.mediaType === "video" && product.mediaUrl ? (
          <VideoPreview src={product.mediaUrl} />
        ) : product.mediaUrl ? (
          <Image
            src={product.mediaUrl}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-16 h-16 text-bunker-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        )}

        {/* overlays */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="purple">{product.category.name}</Badge>
          {product.featured && <Badge variant="cyan">Featured</Badge>}
        </div>

        {/* video indicator */}
        {product.mediaType === "video" && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
            <svg className="w-3 h-3 text-neon-cyan" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span className="text-xs text-slate-300">Preview</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-base leading-snug mb-1.5 line-clamp-2 group-hover:text-purple-200 transition-colors">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-slate-500 text-sm line-clamp-2 mb-3">{product.description}</p>
        )}

        {/* stats + price */}
        <div className="flex items-center justify-between mt-auto mb-4">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {formatCount(product.viewCount)}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {formatCount(product.buyCount)} sold
            </span>
          </div>
          <span className="text-price-green font-bold text-lg">{formatPrice(product.price)}</span>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <Button onClick={handleBuy} variant="gradient" size="lg" className="w-full font-orbitron tracking-wider">
            ⚡ BUY NOW
          </Button>
          <Button onClick={handleContact} variant="ghost" size="md" className="w-full">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.109.547 4.09 1.504 5.82L0 24l6.34-1.488A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm5.868 16.636c-.254.715-1.258 1.31-2.053 1.482-.548.119-1.264.213-3.675-.789-3.085-1.28-5.075-4.416-5.228-4.62-.147-.204-1.236-1.647-1.236-3.141 0-1.494.782-2.225 1.059-2.529.277-.304.604-.38.805-.38.201 0 .402.002.578.01.186.009.435-.07.68.52.254.604.863 2.1.939 2.251.076.152.127.329.025.533-.1.203-.151.33-.3.508-.149.178-.313.398-.447.534-.149.15-.304.313-.13.614.173.3.77 1.27 1.654 2.058 1.137 1.013 2.095 1.326 2.396 1.476.3.15.476.127.651-.076.175-.204.75-.876.95-1.177.2-.3.4-.251.675-.151.276.1 1.75.826 2.05.976.3.15.5.225.574.352.075.125.075.723-.179 1.438z" />
            </svg>
            Talk to Owner
          </Button>
        </div>
      </div>
    </div>
  );
}

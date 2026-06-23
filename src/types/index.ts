import type { Product, Category } from "@/generated/prisma/client";

export type ProductWithCategory = Product & { category: Category };
export type SortOption = "mostBought" | "mostWatched" | "bestPrice" | "newest" | "featured";

"use client";
import { useRouter, useSearchParams } from "next/navigation";
import type { Category } from "@/generated/prisma/client";
import type { SortOption } from "@/types";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "mostWatched", label: "Most Watched" },
  { value: "mostBought", label: "Most Bought" },
  { value: "bestPrice", label: "Best Price" },
  { value: "featured", label: "Featured" },
];

interface FilterBarProps {
  categories: Category[];
}

export default function FilterBar({ categories }: FilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "";
  const activeSort = searchParams.get("sort") || "newest";

  const buildURL = (cat: string, sort: string) => {
    const params = new URLSearchParams();
    if (cat) params.set("category", cat);
    if (sort && sort !== "newest") params.set("sort", sort);
    const qs = params.toString();
    return qs ? `/?${qs}` : "/";
  };

  const handleCategory = (slug: string) => {
    router.push(buildURL(slug, activeSort));
  };

  const handleSort = (sort: string) => {
    router.push(buildURL(activeCategory, sort));
  };

  return (
    <div className="sticky top-0 z-30 bg-bunker-bg/90 backdrop-blur-md border-b border-bunker-border">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* category pills */}
        <div className="flex items-center gap-2 flex-wrap flex-1">
          <button
            onClick={() => handleCategory("")}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              activeCategory === ""
                ? "bg-neon-purple text-white shadow-lg shadow-purple-900/40"
                : "text-slate-400 hover:text-white border border-bunker-border hover:border-purple-500/40"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategory(cat.slug)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.slug
                  ? "bg-neon-purple text-white shadow-lg shadow-purple-900/40"
                  : "text-slate-400 hover:text-white border border-bunker-border hover:border-purple-500/40"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* sort select */}
        <select
          value={activeSort}
          onChange={(e) => handleSort(e.target.value)}
          className="bg-bunker-card border border-bunker-border text-slate-300 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-neon-purple cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

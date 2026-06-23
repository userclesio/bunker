"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import type { ProductWithCategory } from "@/types";
import type { Category } from "@/generated/prisma/client";

interface ProductFormProps {
  initialData?: ProductWithCategory;
}

export default function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
    price: initialData?.price?.toString() ?? "",
    categoryId: initialData?.categoryId ?? "",
    paymentLink: initialData?.paymentLink ?? "",
    telegramLink: initialData?.telegramLink ?? "",
    mediaUrl: initialData?.mediaUrl ?? "",
    mediaType: initialData?.mediaType ?? "image",
    featured: initialData?.featured ?? false,
  });

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then(setCategories);
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const { url, mediaType } = await res.json();
      setForm((f) => ({ ...f, mediaUrl: url, mediaType }));
    } catch {
      setError("File upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.mediaUrl) { setError("Please upload an image or video."); return; }
    setSubmitting(true);
    setError("");
    try {
      const url = initialData
        ? `/api/products/${initialData.id}`
        : "/api/products";
      const method = initialData ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: parseFloat(form.price) }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save");
      }
      router.push("/admin/products");
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 bg-bunker-bg border border-bunker-border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-neon-purple transition-colors";
  const labelClass = "block text-sm font-medium text-slate-300 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {error && (
        <div className="p-3 rounded-lg bg-red-900/20 border border-red-800/50 text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelClass}>Service Name *</label>
          <input className={inputClass} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required placeholder="e.g. Full-Stack Web App Development" />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Description</label>
          <textarea
            className={`${inputClass} resize-none`}
            rows={3}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Describe what you offer..."
          />
        </div>

        <div>
          <label className={labelClass}>Price (USD) *</label>
          <input className={inputClass} type="number" step="0.01" min="0" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} required placeholder="99.00" />
        </div>

        <div>
          <label className={labelClass}>Category *</label>
          <select className={`${inputClass} cursor-pointer`} value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))} required>
            <option value="">Select category...</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Payment Link *</label>
          <input className={inputClass} type="url" value={form.paymentLink} onChange={(e) => setForm((f) => ({ ...f, paymentLink: e.target.value }))} required placeholder="https://your-payment.link" />
        </div>

        <div>
          <label className={labelClass}>Telegram Support Link *</label>
          <input className={inputClass} type="url" value={form.telegramLink} onChange={(e) => setForm((f) => ({ ...f, telegramLink: e.target.value }))} required placeholder="https://t.me/username" />
        </div>
      </div>

      {/* Media upload */}
      <div>
        <label className={labelClass}>Image or Video Sample *</label>
        <div className="border-2 border-dashed border-bunker-border hover:border-neon-purple/40 rounded-xl p-6 text-center transition-colors">
          {form.mediaUrl ? (
            <div className="space-y-3">
              {form.mediaType === "video" ? (
                <video src={form.mediaUrl} controls className="max-h-40 mx-auto rounded-lg" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.mediaUrl} alt="Preview" className="max-h-40 mx-auto rounded-lg object-cover" />
              )}
              <p className="text-sm text-slate-400">
                <span className="text-price-green">✓</span> {form.mediaType === "video" ? "Video" : "Image"} uploaded
              </p>
              <label className="cursor-pointer text-sm text-neon-purple hover:text-purple-300 underline">
                Replace file
                <input type="file" accept="image/*,video/*" onChange={handleFileChange} className="hidden" />
              </label>
            </div>
          ) : (
            <label className="cursor-pointer block">
              <div className="flex flex-col items-center gap-3">
                {uploading ? (
                  <svg className="animate-spin h-8 w-8 text-neon-purple" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                )}
                <span className="text-slate-400 text-sm">
                  {uploading ? "Uploading..." : "Click to upload image or video"}
                </span>
                <span className="text-slate-600 text-xs">MP4, MOV, JPG, PNG, WEBP up to 100MB</span>
              </div>
              <input type="file" accept="image/*,video/*" onChange={handleFileChange} className="hidden" disabled={uploading} />
            </label>
          )}
        </div>
      </div>

      {/* Featured toggle */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
          className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${form.featured ? "bg-neon-purple" : "bg-bunker-border"}`}
        >
          <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${form.featured ? "translate-x-5" : ""}`} />
        </button>
        <label className="text-sm text-slate-300 cursor-pointer" onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}>
          Feature this service (shown with highlight badge)
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={submitting || uploading} size="lg">
          {initialData ? "Save Changes" : "Add Service"}
        </Button>
        <Button type="button" variant="outline" size="lg" onClick={() => router.push("/admin/products")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

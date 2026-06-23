import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-orbitron text-2xl font-bold gradient-text">Add New Service</h1>
        <p className="text-slate-400 text-sm mt-1">Fill in the details for your new service listing</p>
      </div>
      <div className="bg-bunker-card border border-bunker-border rounded-2xl p-8">
        <ProductForm />
      </div>
    </div>
  );
}

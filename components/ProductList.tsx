// components/ProductList.tsx
import ProductCard from "./ProductCard";
import type { Product } from "../models/product";

export default function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="row g-3">
      {products.map((p) => (
        <div key={p.id} className="col-12 col-sm-6 col-md-4">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}

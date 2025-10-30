// models/product.ts
export interface Product {
  id: string;
  title: string;
  description: string;
  price: number; // cents or rupees — choose convention
  image?: string;
  inventory?: number;
  sku?: string;
}

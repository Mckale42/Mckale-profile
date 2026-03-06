import productsData from "@/data/products.json";

export type ProductCategory = "Flower" | "Edibles" | "Vapes" | "Accessories";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  thc: number;
  cbd: number;
  strain: string;
  description: string;
  flavorNotes: string[];
  images: string[];
  featured: boolean;
  deal: string;
}

export const products: Product[] = productsData as Product[];

export const categories: ProductCategory[] = ["Flower", "Edibles", "Vapes", "Accessories"];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

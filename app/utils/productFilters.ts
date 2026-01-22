import { Product } from "@/services/productService";

export const filterByPromotion = (products: Product[]): Product[] => {
  return products.filter((p) => p.promotion === true);
};

export const filterByCategory = (products: Product[], category: string): Product[] => {
  return products.filter(
    (p) => p.category?.toLowerCase() === category.toLowerCase()
  );
};

// app/services/productService.ts
import Papa from "papaparse";

export interface Product {
  id: number;
  name: string;
  description?: string;
  image: string;
  price: number;
  promotion?: boolean;
  category?: string;
}

// Link CSV publicado do Google Sheets
const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTtsNtFaOBYtHCwGvLWPN6i4cr2lIXPY5xu6abFgLC3QU1ID6BHCsF8uv-Za-lUa6z61TFWpXcOXKBU/pub?output=csv";

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const res = await fetch(SHEET_URL);
    if (!res.ok) throw new Error("Erro ao buscar produtos do Google Sheets");

    const csvText = await res.text();

    
    const parsed = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
    });

  
    const products: Product[] = (parsed.data as any[]).map((row) => ({
      id: Number(row.id),
      name: row.nome,
      description: row.descricao,
      image: row.foto,
      price: Number(row.preco),
      promotion: row.promocao === "true" || row.promocao === "1",
      category: row.categoria,
    }));

    return products;
  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
    return [];
  }
};

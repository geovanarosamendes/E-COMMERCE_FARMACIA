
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

const fallbackProducts: Product[] = [
  { id: 101, name: 'Dipirona Sódica 500mg 20 comprimidos', description: 'Analgésico e antitérmico', image: '/Cards/2.png', price: 12.90, promotion: true, category: 'Medicamentos' },
  { id: 102, name: 'Paracetamol 750mg 20 comprimidos', description: 'Alívio de dores e febre', image: '/Cards/2.png', price: 14.49, promotion: true, category: 'Medicamentos' },
  { id: 103, name: 'Vitamina C 1g 10 comprimidos', description: 'Suplemento vitamínico efervescente', image: '/Cards/1.png', price: 18.90, category: 'Vitaminas' },
  { id: 104, name: 'Polivitamínico A-Z 60 cápsulas', description: 'Vitaminas e minerais', image: '/Cards/1.png', price: 39.90, promotion: true, category: 'Vitaminas' },
  { id: 105, name: 'Protetor Solar Facial FPS 60', description: 'Alta proteção e toque seco', image: '/Cards/3.png', price: 54.90, category: 'Beleza' },
  { id: 106, name: 'Hidratante Corporal 400ml', description: 'Hidratação prolongada', image: '/Cards/3.png', price: 27.90, promotion: true, category: 'Beleza' },
  { id: 107, name: 'Antialérgico 10mg 12 comprimidos', description: 'Uso adulto', image: '/Cards/2.png', price: 21.75, category: 'Medicamentos' },
  { id: 108, name: 'Vitamina D 2000UI 60 cápsulas', description: 'Suplemento de vitamina D', image: '/Cards/1.png', price: 32.50, category: 'Vitaminas' },
  { id: 109, name: 'Água Micelar 200ml', description: 'Limpa, demaquila e suaviza', image: '/Cards/3.png', price: 25.99, category: 'Beleza' },
  { id: 110, name: 'Shampoo Fortalecedor 400ml', description: 'Cuidado diário para os cabelos', image: '/Cards/3.png', price: 23.90, category: 'Beleza' },
];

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

  
    const products: Product[] = (parsed.data as Record<string, string>[]).map((row) => ({
      id: Number(row.id),
      name: row.nome,
      description: row.descricao,
      image: row.imgUrl,
      price: Number(row.preco),
      promotion: String(row.promocao).toLowerCase() === "true",
      category: row.categoria,
    }));

    return products.length ? products : fallbackProducts;
  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
    return fallbackProducts;
  }
};

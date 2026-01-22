import { NextResponse } from "next/server";
import { fetchProducts } from "@/services/productService";

export async function GET() {
  try {
    const products = await fetchProducts();

    return NextResponse.json(products, {
      status: 200,
    });
  } catch (error) {
    console.error("Erro na API de produtos:", error);
    return NextResponse.json(
      { message: "Erro ao carregar produtos" },
      { status: 500 }
    );
  }
}

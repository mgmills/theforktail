import { NextResponse } from "next/server";
import { getProducts } from "@/lib/sheets";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json(products);
  } catch (err) {
    console.error("Failed to fetch products:", err);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}

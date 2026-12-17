import { NextRequest, NextResponse } from "next/server";
import { addToCart, getCart } from "@/lib/cart";

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get("userId") || "guest";
  return NextResponse.json({ cart: getCart(userId) });
}

export async function POST(req: NextRequest) {
  const { userId = "guest", productId, quantity = 1 } = await req.json();
  if (!productId) return NextResponse.json({ error: "Missing productId" }, { status: 400 });
  const cart = addToCart(userId, productId, quantity);
  return NextResponse.json({ cart });
}

import { NextRequest, NextResponse } from "next/server";
import { getCart, clearCart, markPurchased } from "@/lib/cart";

export async function POST(req: NextRequest) {
  const { userId = "guest" } = await req.json();
  const cart = getCart(userId);
  if (cart.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }
  cart.forEach((item) => markPurchased(userId, item.productId));
  clearCart(userId);
  const total = cart.reduce((sum, i) => sum + i.quantity, 0);
  return NextResponse.json({ message: "Purchase confirmed", items: cart.length, totalQuantity: total });
}

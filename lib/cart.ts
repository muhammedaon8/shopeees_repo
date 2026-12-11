export type CartItem = { productId: number; quantity: number };

const carts: Record<string, CartItem[]> = {};

export function getCart(userId: string) {
  return carts[userId] ?? [];
}

export function addToCart(userId: string, productId: number) {
  const cart = (carts[userId] ??= []);
  const existing = cart.find((i) => i.productId === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ productId, quantity: 1 });
  return cart;
}

export function clearCart(userId: string) {
  carts[userId] = [];
}

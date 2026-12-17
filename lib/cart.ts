export type CartItem = { productId: number; quantity: number };

const carts: Record<string, CartItem[]> = {};
const purchased: Record<string, number[]> = {};

export function getCart(userId: string) {
  return carts[userId] ?? [];
}

export function addToCart(userId: string, productId: number, quantity = 1) {
  const cart = (carts[userId] ??= []);
  const existing = cart.find((i) => i.productId === productId);
  if (existing) existing.quantity += quantity;
  else cart.push({ productId, quantity });
  return cart;
}

export function removeFromCart(userId: string, productId: number) {
  carts[userId] = (carts[userId] ?? []).filter((i) => i.productId !== productId);
  return carts[userId];
}

export function clearCart(userId: string) {
  carts[userId] = [];
}

export function getPurchased(userId: string) {
  return purchased[userId] ?? [];
}

export function markPurchased(userId: string, productId: number) {
  const list = (purchased[userId] ??= []);
  if (!list.includes(productId)) list.push(productId);
  return list;
}

export function isPurchased(userId: string, productId: number) {
  return (purchased[userId] ?? []).includes(productId);
}

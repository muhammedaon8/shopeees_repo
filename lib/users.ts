import { createHash } from "crypto";

export type User = { id: string; name: string; email: string; password: string };

export function hashPassword(password: string) {
  return createHash("sha256").update(password).digest("hex");
}

const users: User[] = [
  { id: "1", name: "Demo User", email: "demo@shop.com", password: hashPassword("password123") },
];

export function findUser(email: string, password?: string) {
  return users.find((u) => u.email === email && (password === undefined || u.password === password));
}

export function addUser(user: User) {
  users.push(user);
}

export function emailExists(email: string) {
  return users.some((u) => u.email === email);
}

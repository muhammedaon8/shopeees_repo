import { NextRequest, NextResponse } from "next/server";
import { addUser, emailExists, hashPassword } from "@/lib/users";

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json();
  if (!name || !email || !password) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  if (emailExists(email)) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  }
  const user = { id: Date.now().toString(), name, email, password: hashPassword(password) };
  addUser(user);
  return NextResponse.json({ message: "Account created", user: { id: user.id, name, email } });
}

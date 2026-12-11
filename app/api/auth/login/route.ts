import { NextRequest, NextResponse } from "next/server";
import { findUser, hashPassword } from "@/lib/users";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const user = findUser(email, hashPassword(password));
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  return NextResponse.json({ message: "Login successful", user: { id: user.id, name: user.name, email: user.email } });
}

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "@/lib/prisma";
import { parse } from "cookie";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function GET(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie") || "";
    const cookies = parse(cookieHeader || "");
    const token = cookies.token;

    if (!token) return NextResponse.json({ user: null }, { status: 200 });
    let payload;
    try {
      payload = jwt.verify(token, JWT_SECRET) as {
        userId: number;
        email: string;
      };
    } catch (error) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, name: true, email: true },
    });

    return NextResponse.json({ user: user ?? null }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}

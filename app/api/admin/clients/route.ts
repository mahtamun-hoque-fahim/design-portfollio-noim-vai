import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { clients } from "@/lib/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = getDb();
  if (!db) return NextResponse.json([]);
  const all = await db.select().from(clients).orderBy(clients.order);
  return NextResponse.json(all);
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await req.json();
  const db = getDb();
  if (!db) return NextResponse.json({ error: "No DB" }, { status: 500 });
  const [row] = await db.insert(clients).values(data).returning();
  return NextResponse.json(row);
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const db = getDb();
  if (!db) return NextResponse.json({ ok: true });
  await db.delete(clients).where(eq(clients.id, id));
  return NextResponse.json({ ok: true });
}

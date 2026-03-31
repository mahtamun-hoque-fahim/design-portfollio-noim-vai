import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = getDb();
  if (!db) return NextResponse.json([]);
  const msgs = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  return NextResponse.json(msgs);
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, isRead } = await req.json();
  const db = getDb();
  if (!db) return NextResponse.json({ ok: true });
  await db.update(contactMessages).set({ isRead }).where(eq(contactMessages.id, id));
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const db = getDb();
  if (!db) return NextResponse.json({ ok: true });
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  return NextResponse.json({ ok: true });
}

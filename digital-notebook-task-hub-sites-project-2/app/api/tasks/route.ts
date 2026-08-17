import { and, desc, eq } from "drizzle-orm";
import { getChatGPTUser } from "../../chatgpt-auth";
import { getDb } from "../../../db";
import { tasks, users } from "../../../db/schema";

async function currentUser() {
  const identity = await getChatGPTUser();
  if (!identity) return null;
  const db = getDb();
  const existing = await db.select().from(users).where(eq(users.email, identity.email)).limit(1);
  if (existing[0]) return existing[0];
  const now = new Date();
  const record = { id: crypto.randomUUID(), email: identity.email, name: identity.fullName, image: null, googleAccessToken: null, googleRefreshToken: null, createdAt: now, updatedAt: now };
  await db.insert(users).values(record);
  return record;
}

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const archive = new URL(request.url).searchParams.get("archived") === "true";
  const rows = await getDb().select().from(tasks).where(and(eq(tasks.userId, user.id), eq(tasks.isArchived, archive))).orderBy(desc(tasks.startDate));
  return Response.json({ tasks: rows });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const input = await request.json() as { title?: string; description?: string; priority?: "LOW" | "MEDIUM" | "HIGH"; categoryId?: string; startDate?: string; dueDate?: string };
  if (!input.title?.trim()) return Response.json({ error: "Title is required" }, { status: 400 });
  const now = new Date();
  const task = { id: crypto.randomUUID(), title: input.title.trim(), description: input.description ?? null, priority: input.priority ?? "MEDIUM" as const, status: "TODO" as const, startDate: input.startDate ? new Date(input.startDate) : now, dueDate: input.dueDate ? new Date(input.dueDate) : null, isArchived: false, userId: user.id, categoryId: input.categoryId ?? null, createdAt: now, updatedAt: now };
  await getDb().insert(tasks).values(task);
  return Response.json({ task }, { status: 201 });
}

export async function PATCH(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const input = await request.json() as { id?: string; title?: string; status?: "TODO" | "IN_PROGRESS" | "DONE"; priority?: "LOW" | "MEDIUM" | "HIGH"; isArchived?: boolean };
  if (!input.id) return Response.json({ error: "Task id is required" }, { status: 400 });
  const patch = { ...(input.title !== undefined && { title: input.title }), ...(input.status !== undefined && { status: input.status }), ...(input.priority !== undefined && { priority: input.priority }), ...(input.isArchived !== undefined && { isArchived: input.isArchived }), updatedAt: new Date() };
  const updated = await getDb().update(tasks).set(patch).where(and(eq(tasks.id, input.id), eq(tasks.userId, user.id))).returning();
  if (!updated[0]) return Response.json({ error: "Task not found" }, { status: 404 });
  return Response.json({ task: updated[0] });
}

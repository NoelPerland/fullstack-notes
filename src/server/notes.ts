import { getDb } from "../db";
import { notes } from "../db/schema";
import { eq, desc } from "drizzle-orm";

export type Note = typeof notes.$inferSelect;
export type NewNote = typeof notes.$inferInsert;

// Hämta alla anteckningar
export async function getNotes(): Promise<Note[]> {
  const db = await getDb();
  console.log("🔍 getNotes called");
  try {
    const result = await db.query.notes.findMany({
      orderBy: [desc(notes.createdAt)],
    });
    console.log("📝 Found notes:", result);
    return result;
  } catch (error) {
    console.error("❌ getNotes error:", error);
    throw error;
  }
}

// Försök fixa  CRUD
export async function getNoteById(id: number): Promise<Note | undefined> {
  const db = await getDb();
  try {
    return await db.query.notes.findFirst({
      where: eq(notes.id, id),
    });
  } catch (error) {
    console.error("❌ getNoteById error:", error);
    throw error;
  }
}

export async function addNote(data: {
  title: string;
  content?: string;
}): Promise<Note> {
  const db = await getDb();
  console.log("addNote called with:", data);
  try {
    const result = await db.insert(notes).values(data);
    console.log("Insert result:", result);
    const insertedId = (result as any)[0].insertId as number;
    const newNote = await getNoteById(insertedId);
    if (!newNote) throw new Error("Failed to create note");
    console.log("✅ Created note:", newNote);
    return newNote;
  } catch (error) {
    console.error("error:", error);
    throw error;
  }
}

export async function updateNote(
  id: number,
  data: Partial<Omit<Note, "id" | "createdAt">>
): Promise<Note> {
  const db = await getDb();
  try {
    await db.update(notes).set(data).where(eq(notes.id, id));
    const updated = await getNoteById(id);
    if (!updated) throw new Error("Failed to update note");
    return updated;
  } catch (error) {
    console.error("❌ updateNote error:", error);
    throw error;
  }
}

export async function deleteNote(id: number): Promise<void> {
  const db = await getDb();
  try {
    await db.delete(notes).where(eq(notes.id, id));
  } catch (error) {
    console.error("❌ deleteNote error:", error);
    throw error;
  }
}

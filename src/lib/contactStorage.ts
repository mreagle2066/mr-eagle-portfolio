import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  message: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "contact-submissions.json");

/**
 * Persists a contact inquiry to a local JSON store inside `/data`.
 * Isolated behind this function so it can be swapped for Supabase or Postgres later.
 */
export async function saveContactSubmission(
  input: Omit<ContactSubmission, "id" | "createdAt">
): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });

  let existing: ContactSubmission[] = [];
  try {
    const raw = await readFile(SUBMISSIONS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code !== "ENOENT") {
      throw err;
    }
  }

  const record: ContactSubmission = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };

  existing.push(record);
  await writeFile(
    SUBMISSIONS_FILE,
    JSON.stringify(existing, null, 2),
    "utf8"
  );
}

import fs from "node:fs/promises";
import path from "node:path";

type FileUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  avatarUrl?: string;
  resetPasswordTokenHash?: string;
  resetPasswordExpiresAt?: string;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
};

type FileResume = Record<string, unknown> & {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  versions?: Array<Record<string, unknown>>;
  ats?: { score?: number };
};

type FileAnalytics = {
  id: string;
  userId: string;
  resumeId: string;
  event: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
};

type FileDraft = {
  id: string;
  userId: string;
  clientId: string;
  resumeId?: string;
  payload: unknown;
  savedAt: string;
};

type FileDatabase = {
  users: FileUser[];
  resumes: FileResume[];
  analytics: FileAnalytics[];
  drafts: FileDraft[];
};

const dbPath = path.join(process.cwd(), ".data", "app-db.json");
const emptyDb: FileDatabase = {
  users: [],
  resumes: [],
  analytics: [],
  drafts: [],
};

let writeQueue = Promise.resolve();

export function shouldUseFileDb() {
  return !process.env.MONGODB_URI;
}

async function ensureDb() {
  await fs.mkdir(path.dirname(dbPath), { recursive: true });
  try {
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify(emptyDb, null, 2), "utf8");
  }
}

export async function readFileDb(): Promise<FileDatabase> {
  await ensureDb();
  const raw = await fs.readFile(dbPath, "utf8");
  return { ...emptyDb, ...JSON.parse(raw) } as FileDatabase;
}

export async function writeFileDb(db: FileDatabase) {
  writeQueue = writeQueue.then(async () => {
    await ensureDb();
    await fs.writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
  });
  await writeQueue;
}

export async function mutateFileDb<T>(mutator: (db: FileDatabase) => T | Promise<T>) {
  const db = await readFileDb();
  const result = await mutator(db);
  await writeFileDb(db);
  return result;
}

export type { FileAnalytics, FileDraft, FileResume, FileUser };

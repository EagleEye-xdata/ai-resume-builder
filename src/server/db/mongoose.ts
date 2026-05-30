import mongoose from "mongoose";
import fs from "node:fs/promises";
import path from "node:path";
import { MongoMemoryServer } from "mongodb-memory-server";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  memoryServer: MongoMemoryServer | null;
};

const globalForMongoose = globalThis as typeof globalThis & {
  mongooseCache?: MongooseCache;
};

const cache = globalForMongoose.mongooseCache ?? {
  conn: null,
  promise: null,
  memoryServer: null,
};

globalForMongoose.mongooseCache = cache;

export async function connectToDatabase() {
  if (cache.conn) {
    return cache.conn;
  }

  let uri = process.env.MONGODB_URI;

  if (!uri) {
    const dbPath = path.join(process.cwd(), ".data", "mongodb");
    await fs.mkdir(dbPath, { recursive: true });
    cache.memoryServer ??= await MongoMemoryServer.create({
      instance: {
        dbName: "ai-resume-builder",
        dbPath,
        storageEngine: "wiredTiger",
      },
    });
    uri = cache.memoryServer.getUri();
  }

  cache.promise ??= mongoose.connect(uri, {
    bufferCommands: false,
  });

  cache.conn = await cache.promise;
  return cache.conn;
}

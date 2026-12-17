import mongoose from "mongoose";

// Read the database URL from our .env.local file
const MONGODB_URI = process.env.MONGODB_URI;

// If we forgot to add MONGODB_URI to .env.local, stop immediately with a clear error message
if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

// TypeScript interface so TypeScript knows what our cache looks like
interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}

// Attach the cache to Node's global object so it survives hot-reloads in development
const globalWithMongoose = global as typeof global & {
    mongoose?: MongooseCache;
};

// If the cache doesn't exist yet, create an empty one
const cached: MongooseCache = globalWithMongoose.mongoose ?? {
    conn: null,
    promise: null,
};

globalWithMongoose.mongoose = cached;

export async function connectToDatabase() {
    // 1. If we already have a working connection, return it right away
    if (cached.conn) {
        return cached.conn;
    }

    // 2. If a connection attempt hasn't started yet, start one
    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI as string).then((mongooseInstance) => {
            return mongooseInstance;
        });
    }

    // 3. Wait for the connection to finish, save it in cache, and return it
    cached.conn = await cached.promise;
    return cached.conn;
}
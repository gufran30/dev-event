import mongoose, { Connection } from 'mongoose';

// Type definition for the mongoose connection cache
interface MongooseCache {
  conn: Connection | null;
  promise: Promise<Connection> | null;
}

// Declare global namespace to persist connection cache across module reloads in development
declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

// Initialize the cache
let cached: MongooseCache = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Connects to MongoDB using Mongoose with connection caching
 * 
 * In development, this prevents creating multiple connections during hot reloads.
 * In production, this ensures a single connection instance is maintained.
 * 
 * @returns Promise<Connection> - The mongoose database connection
 * @throws Error if MONGODB_URI is not defined in environment variables
 */
async function connectToDatabase(): Promise<Connection> {
  // Return cached connection if available
  if (cached.conn) {
    return cached.conn;
  }

  // Return cached promise if connection is in progress
  if (cached.promise) {
    return cached.promise;
  }

  // Validate MongoDB URI
  const mongodbUri = process.env.MONGODB_URI;
  if (!mongodbUri) {
    throw new Error(
      'MONGODB_URI environment variable is not defined. Please check your .env.local file.'
    );
  }

  // Create new connection promise
  cached.promise = mongoose
    .connect(mongodbUri, {
      // Connection pool options
      maxPoolSize: 10,
      minPoolSize: 5,
      socketTimeoutMS: 45000,
    })
    .then((mongooseInstance) => {
      cached.conn = mongooseInstance.connection;
      return cached.conn;
    })
    .catch((error) => {
      cached.promise = null;
      throw new Error(`Failed to connect to MongoDB: ${error.message}`);
    });

  return cached.promise;
}

/**
 * Closes the MongoDB connection
 * Useful for graceful shutdown or cleanup during testing
 */
async function closeDatabase(): Promise<void> {
  if (cached.conn) {
    await mongoose.disconnect();
    cached.conn = null;
    cached.promise = null;
  }
}

export { connectToDatabase, closeDatabase };

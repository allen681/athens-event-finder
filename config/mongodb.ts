import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;

const connectMongoDB = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in environment variables.");
  }

  if (mongoose.connection.readyState === 1) return;
  connectionPromise ??= mongoose.connect(uri).catch((error: unknown) => {
    connectionPromise = null;
    throw error;
  });
  await connectionPromise;
};

export default connectMongoDB;

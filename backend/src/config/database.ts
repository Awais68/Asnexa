import mongoose from "mongoose";
import { env } from "./env";

export async function connectDB(): Promise<void> {
  const uri = env.MONGODB_URI;

  try {
    await mongoose.connect(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error", {
      name: err instanceof Error ? err.name : "UnknownError",
    });
    process.exit(1);
  }

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB runtime error", { name: err.name });
  });
}

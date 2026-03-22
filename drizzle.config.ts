import { defineConfig } from "drizzle-kit";
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");

export default defineConfig({
  out: "./drizzle",
  dialect: "postgresql",
  schema: "./database/schema.ts",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});

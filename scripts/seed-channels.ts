import postgres from "postgres";
import * as schema from "../database/schema";
import { channels } from "../database/schema";
import { drizzle } from "drizzle-orm/postgres-js";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");

const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client, { schema });

async function seedChannels() {
  try {
    console.log("🌱 Seeding channels...");

    await db
      .insert(channels)
      .values([
        {
          name: "freeCodeCamp.org",
          url: "https://www.youtube.com/@freecodecamp",
          forHandle: "freecodecamp",
        },
        {
          name: "DeepLearning.AI",
          url: "https://www.youtube.com/@deeplearningai",
          forHandle: "deeplearningai",
        },
        {
          name: "StatQuest with Josh Starmer",
          url: "https://www.youtube.com/@statquest",
          forHandle: "statquest",
        },
        {
          name: "AI Coffee Break",
          url: "https://www.youtube.com/@AICoffeeBreak",
          forHandle: "AICoffeeBreak",
        },
        {
          name: "Two Minute Papers",
          url: "https://www.youtube.com/@TwoMinutePapers",
          forHandle: "TwoMinutePapers",
        },
        {
          name: "ritvikmath",
          url: "https://www.youtube.com/@ritvikmath",
          forHandle: "ritvikmath",
        },
        {
          name: "Machine Learning Street Talk",
          url: "https://www.youtube.com/@MachineLearningStreetTalk",
          forHandle: "MachineLearningStreetTalk",
        },
        {
          name: "sentdex",
          url: "https://www.youtube.com/@sentdex",
          forHandle: "sentdex",
        },
        {
          name: "Krish Naik",
          url: "https://www.youtube.com/@krishnaik06",
          forHandle: "krishnaik06",
        },
        {
          name: "CodeWithHarry",
          url: "https://www.youtube.com/@CodeWithHarry",
          forHandle: "CodeWithHarry",
        },
        {
          name: "Andrej Karpathy",
          url: "https://www.youtube.com/@AndrejKarpathy",
          forHandle: "AndrejKarpathy",
        },
      ])
      .onConflictDoNothing();

    console.log("✅ Channels seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seedChannels();

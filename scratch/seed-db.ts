import { db } from "../src/db";
import { users } from "../src/db/schema";

async function seed() {
  try {
    await db.insert(users).values({
      name: "Vibe Coder",
      email: "vibe@coder.com",
      bio: "Coding with good vibes",
    });
    console.log("✅ Seed successful!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seed();

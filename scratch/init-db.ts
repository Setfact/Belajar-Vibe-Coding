import mysql from "mysql2/promise";

async function createDb() {
  try {
    // Connect without database name first
    // In Bun, process.env is populated by default if .env exists
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "", // Assuming root has no password in XAMPP
    });

    await connection.query("CREATE DATABASE IF NOT EXISTS belajar_vibe;");
    console.log("✅ Database 'belajar_vibe' created or already exists.");
    await connection.end();
  } catch (error) {
    console.error("❌ Error creating database:", error);
    process.exit(1);
  }
}

createDb();

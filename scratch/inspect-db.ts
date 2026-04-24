import mysql from "mysql2/promise";

async function inspectTable() {
  try {
    const connection = await mysql.createConnection("mysql://root:@localhost:3306/belajar_vibe");
    const [rows] = await connection.query("DESCRIBE users;");
    console.log(JSON.stringify(rows, null, 2));
    await connection.end();
  } catch (error) {
    console.error("❌ Error inspecting table:", error);
  }
}

inspectTable();

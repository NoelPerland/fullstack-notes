import mysql from "mysql2/promise";

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root",
      database: "notes_app",
    });
    console.log("✅ Databas-anslutning OK!");
    await connection.end();
  } catch (error) {
    console.error("❌ Databas-anslutning MISSLYCKADES:", error.message);
  }
}

testConnection();

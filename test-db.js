import mysql from "mysql2/promise";

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root",
      database: "notes_app",
    });
    console.log("Database connection OK!");
    await connection.end();
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

testConnection();

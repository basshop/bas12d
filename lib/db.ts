// // lib/db.ts
// import mysql from "mysql2/promise"

// export const db = mysql.createPool({
//   host: process.env.MYSQL_HOST || "localhost",
//   user: process.env.MYSQL_USER || "xdowxyz_lul_",
//   password: process.env.MYSQL_PASSWORD || "3DM*xp0lm*atbn3V",
//   database: process.env.MYSQL_DATABASE || "xdowxyz_lul_",
// })
// lib/db.ts
// localhost:3306 (ค่าเริ่มต้นสำหรับ MariaDB, v10.6.22)
import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: process.env.MYSQL_HOST || "localhost",   // เซิร์ฟเวอร์ MySQL
  user: process.env.MYSQL_USER || "xdowxyz_bas",        // User MySQL
  password: process.env.MYSQL_PASSWORD || "@IsEr2z5zx_xtQg3",    // รหัสผ่าน
  database: process.env.MYSQL_DATABASE || "xdowxyz_bas" // ชื่อฐานข้อมูล
});


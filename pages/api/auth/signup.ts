import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";  // นำเข้าตัว db ที่คุณสร้าง

type Data = { ok?: boolean; error?: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, email, password } = req.body as { name: string; email: string; password: string };
  if (!name || !email || !password) return res.status(400).json({ error: "กรอกข้อมูลไม่ครบ" });

  try {
    // ตรวจสอบอีเมลซ้ำ
    const [rows] = await db.query("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
    // @ts-ignore
    if ((rows as any).length > 0) {
      return res.status(409).json({ error: "อีเมลนี้ถูกใช้งานแล้ว" });
    }

    const hashed = await bcrypt.hash(password, 10);

    await db.query("INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, NOW())", [
      name,
      email,
      hashed,
    ]);

    return res.status(201).json({ ok: true });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: "เกิดข้อผิดพลาดในเซิร์ฟเวอร์" });
  }
}

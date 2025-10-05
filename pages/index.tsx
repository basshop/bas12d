// Project: Next.js + shadcn UI (TypeScript)
// Files included below. Copy each into your Next.js project (uses `pages/` API routes).

/* ===================== file: pages/register.tsx ===================== */
import React, { useState } from "react";
import Head from "next/head";

// If you've installed shadcn/ui components, imports might look like this:
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Signup failed");
      setMessage("สมัครสมาชิกเรียบร้อย — ไปล็อกอินได้เลย");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err: any) {
      setMessage(err.message || "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>สมัครสมาชิก</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>สมัครสมาชิก</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>ชื่อ</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} required />
              </div>

              <div>
                <Label>อีเมล</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>

              <div>
                <Label>รหัสผ่าน</Label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
              </div>

              <div className="pt-2">
                <Button type="submit" disabled={loading} className="w-full  bg-amber-500 hover:bg-amber-600">
                  {loading ? "กำลังส่ง..." : "สมัครสมาชิก"}
                </Button>
              </div>

              {message && (
                <div className="text-sm mt-2 text-center text-slate-700">{message}</div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}


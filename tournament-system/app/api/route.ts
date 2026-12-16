import { pool } from "@/lib/db/client";
import { NextResponse } from "next/server";

// export async function GET() {
//   return NextResponse.json({
//     status: "ok",
//     service: "tournament-system",
//   });
// }

// app/api/health-db/route.ts

export async function GET() {
  const { rows } = await pool.query("SELECT * FROM tournament");
  console.info("DB rows:", rows);
  console.info("DB rows length:", rows.length);
  console.info("DB rows type:", typeof rows);
  return NextResponse.json({ rows });
}
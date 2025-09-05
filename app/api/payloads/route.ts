import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const payloadDir = path.join(process.cwd(), "public", "payloads");
  let files: string[] = [];
  try {
    files = fs.readdirSync(payloadDir);
  } catch (err) {
    console.error("Error reading payloads folder:", err);
  }

  const payloads = files.map((f) => ({
    name: f,
    url: `/payloads/${f}`,
  }));

  return NextResponse.json({ payloads });
}

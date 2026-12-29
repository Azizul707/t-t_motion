import fs from "node:fs";
import path from "node:path";

export function sampleVideoExists(fileName: string): boolean {
  const filePath = path.join(process.cwd(), "public", "videos", fileName);
  return fs.existsSync(filePath);
}

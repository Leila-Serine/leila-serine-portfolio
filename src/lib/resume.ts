import { access } from "node:fs/promises";
import { join } from "node:path";
import { portfolio } from "@/data/portfolio";

export async function getResume() {
  if (!portfolio.resume || !/^\/[\w./-]+\.pdf$/i.test(portfolio.resume) || portfolio.resume.split("/").includes("..")) return null;
  try {
    await access(join(process.cwd(), "public", portfolio.resume));
    return portfolio.resume;
  } catch {
    return null;
  }
}

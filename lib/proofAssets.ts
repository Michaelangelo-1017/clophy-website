import fs from "fs";
import path from "path";

const PROOF_DIR = path.join(process.cwd(), "public", "images", "proof");
const IMAGES_DIR = path.join(process.cwd(), "public", "images");

export function proofFileExists(filename: string): boolean {
  try {
    return fs.existsSync(path.join(PROOF_DIR, filename));
  } catch {
    return false;
  }
}

export function imageFileExists(relativeFromImages: string): boolean {
  try {
    return fs.existsSync(path.join(IMAGES_DIR, relativeFromImages));
  } catch {
    return false;
  }
}

/** Prefer proof/founder-hero.jpg, else public/images/founder.jpg */
export function resolveFounderPortrait(): string | null {
  if (proofFileExists("founder-hero.jpg")) {
    return "/images/proof/founder-hero.jpg";
  }
  if (imageFileExists("founder.jpg")) {
    return "/images/founder.jpg";
  }
  return null;
}

export function listExistingProof(files: string[]): string[] {
  return files.filter((file) => proofFileExists(file));
}

export const isDev = process.env.NODE_ENV !== "production";

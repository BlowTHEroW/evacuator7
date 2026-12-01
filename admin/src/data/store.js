import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.resolve(__dirname, "../../data");

function filePath(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

export async function ensureDataFiles(defaults = {}) {
  await fs.ensureDir(DATA_DIR);
  for (const [name, value] of Object.entries(defaults)) {
    const target = filePath(name);
    if (!(await fs.pathExists(target))) {
      await fs.writeJson(target, value, { spaces: 2 });
    }
  }
}

export async function readCollection(name, fallback = []) {
  const target = filePath(name);
  if (!(await fs.pathExists(target))) {
    await fs.writeJson(target, fallback, { spaces: 2 });
    return structuredClone(fallback);
  }
  return await fs.readJson(target);
}

export async function writeCollection(name, data) {
  await fs.writeJson(filePath(name), data, { spaces: 2 });
  return data;
}

export async function readObject(name, fallback = {}) {
  return readCollection(name, fallback);
}

export async function writeObject(name, data) {
  return writeCollection(name, data);
}

export function sameId(a, b) {
  return String(a) === String(b);
}

export function nextNumericId(items) {
  const nums = items
    .map((item) => Number(item.id))
    .filter((n) => Number.isFinite(n));
  return nums.length ? Math.max(...nums) + 1 : 1;
}

export function createId(items = []) {
  if (items.every((item) => item.id == null || Number.isFinite(Number(item.id)))) {
    return nextNumericId(items);
  }
  return uuidv4();
}

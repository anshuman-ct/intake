const BASE36_CHARS = "0123456789abcdefghijklmnopqrstuvwxyz";
const SLUG_MAX_LENGTH = 50;
const SUFFIX_LENGTH = 6;

function getRandomBase36(length: number): string {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += BASE36_CHARS[Math.floor(Math.random() * BASE36_CHARS.length)];
  }
  return result;
}

function normalizeForSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateSlug(name: string): string {
  const base = normalizeForSlug(name).slice(0, SLUG_MAX_LENGTH - SUFFIX_LENGTH - 1);
  const suffix = getRandomBase36(SUFFIX_LENGTH);
  return `${base}-${suffix}`;
}

export async function generateUniqueSlug(
  name: string,
  checkExists: (slug: string) => Promise<boolean>
): Promise<string> {
  const slug = generateSlug(name);
  const exists = await checkExists(slug);

  if (!exists) {
    return slug;
  }

  const retrySlug = generateSlug(name);
  const retryExists = await checkExists(retrySlug);

  if (!retryExists) {
    return retrySlug;
  }

  return generateSlug(name + "-" + getRandomBase36(4));
}
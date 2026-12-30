import fs from "node:fs";
import path from "node:path";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";

/**
 * Returns the public path of the résumé PDF for a locale, or null when the
 * file is not in /public yet. Pages are static, so this runs at build time.
 */
export function resumeHref(locale: Locale): string | null {
  const file = site.resume[locale];
  return fs.existsSync(path.join(process.cwd(), "public", file)) ? `/${file}` : null;
}

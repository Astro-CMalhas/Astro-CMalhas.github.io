// Saves the most recent NASA Astronomy Picture of the Day to apod/latest.json.
// The site reads that file first, so visitors do not depend on NASA's API being up or under its rate limit.
// Run by .github/workflows/update-apod.yml. Uses the NASA_API_KEY environment variable, or DEMO_KEY if it is unset.
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
const root = fileURLToPath(new URL("../", import.meta.url));
const outFile = path.join(root, "apod", "latest.json");

function utcDay(offsetDays) {
  return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10);
}

async function getJson(url) {
  let lastError = new Error("no attempt made");
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (res.ok) return await res.json();
      lastError = new Error(`HTTP ${res.status}`);
      // Only retry rate limits and server errors; a 404 means "not published yet".
      if (res.status !== 429 && res.status < 500) break;
    } catch (err) {
      lastError = err;
    }
    await new Promise((resolve) => setTimeout(resolve, 3000 * attempt));
  }
  throw lastError;
}

// NASA sometimes returns its own logo instead of a picture; skip those.
function isPlaceholder(item) {
  return (
    /^nasa science$/i.test((item.title || "").trim()) ||
    /nasa-logo/i.test(item.url || "") ||
    (item.explanation || "").startsWith("Discover the cosmos!")
  );
}

async function main() {
  let picked = null;
  for (const offset of [0, -1, -2, -3]) {
    const date = utcDay(offset);
    const url = `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(apiKey)}&date=${date}`;
    try {
      const item = await getJson(url);
      if (!isPlaceholder(item)) {
        picked = item;
        break;
      }
    } catch (err) {
      console.warn(`No usable picture for ${date}: ${err.message}`);
    }
  }

  if (!picked) {
    console.warn("NASA returned no usable picture. Leaving apod/latest.json unchanged.");
    return;
  }

  const date = picked.date;
  const snapshot = {
    date,
    title: (picked.title || "").trim(),
    explanation: (picked.explanation || "").trim(),
    credit: (picked.copyright || "").replace(/\s+/g, " ").trim(),
    media_type: picked.media_type === "video" ? "video" : picked.media_type === "image" ? "image" : "other",
    url: picked.url || null,
    page: `https://apod.nasa.gov/apod/ap${date.slice(2, 4)}${date.slice(5, 7)}${date.slice(8, 10)}.html`,
    fetched_at: new Date().toISOString(),
  };

  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
  console.log(`Saved the picture for ${date} (${snapshot.media_type}).`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

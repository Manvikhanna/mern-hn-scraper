import { scrapeTopStories } from "@/lib/scraper";

let startupPromise;

export async function runStartupScrape() {
  if (process.env.NEXT_RUNTIME === "edge" || !process.env.MONGODB_URI) {
    return;
  }

  if (!startupPromise) {
    startupPromise = scrapeTopStories().catch((error) => {
      console.error("Startup scrape failed:", error.message);
    });
  }

  await startupPromise;
}

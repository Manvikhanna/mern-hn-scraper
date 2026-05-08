import { scrapeTopStories } from "@/lib/scraper";
import { successResponse, errorResponse } from "@/lib/apiResponse";

export async function POST() {
  try {
    const stories = await scrapeTopStories();
    return successResponse(
      {
        message: "Scrape completed successfully.",
        count: stories.length
      },
      201
    );
  } catch (error) {
    return errorResponse(error.message || "Scrape failed.", 500);
  }
}

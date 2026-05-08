import { getStories } from "@/controllers/storyController";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { getAuthUserId } from "@/middleware/auth";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get("page") || 1;
    const limit = searchParams.get("limit") || 10;
    const bookmarked = searchParams.get("bookmarked") === "true";
    const userId = getAuthUserId(request);

    if (bookmarked && !userId) {
      return errorResponse("Authentication required.", 401);
    }

    const result = await getStories({ page, limit, userId, bookmarked });
    return successResponse(result);
  } catch (error) {
    return errorResponse(error.message || "Failed to fetch stories.", 500);
  }
}

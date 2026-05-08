import { toggleBookmark } from "@/controllers/storyController";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { requireAuth } from "@/middleware/auth";

export async function POST(request, { params }) {
  try {
    const userId = requireAuth(request);
    const resolvedParams = await params;
    const result = await toggleBookmark(resolvedParams.id, userId);
    return successResponse(result);
  } catch (error) {
    let status = 500;

    if (error.message === "Authentication required.") {
      status = 401;
    } else if (error.message === "Story not found.") {
      status = 404;
    }

    return errorResponse(error.message || "Failed to update bookmark.", status);
  }
}

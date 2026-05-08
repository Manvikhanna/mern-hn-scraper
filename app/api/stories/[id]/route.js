import { getStoryById } from "@/controllers/storyController";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { getAuthUserId } from "@/middleware/auth";

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const userId = getAuthUserId(request);
    const story = await getStoryById(resolvedParams.id, userId);
    return successResponse(story);
  } catch (error) {
    const status = error.message === "Story not found." ? 404 : 500;
    return errorResponse(error.message || "Failed to fetch story.", status);
  }
}
